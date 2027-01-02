import { LitElement, html, svg, css } from 'lit';
import { keyed } from 'lit/directives/keyed.js';
import { QUADRANT_ZONES, SEXTANT_ZONES, ACCENT_COLORS, isMainStateEntity,
         LAYOUT_PROPS, CORNER_SLOTS, normalizeLayout, resolveLayoutForDevice,
         findDeviceEntities, readRingColor,
         CARD_VERSION, BUILD_DATE } from './toothbrush-card.js';
import { t } from './translations.js';
import { filesHeads } from './brush-heads.js';
import { assignSessions, cleanRule, heldSessions, MAX_PEOPLE, onSessions, PART_MINUTES, PARTS, saveRule,
         timeProblem, usesOrder, watchRule, windowOf } from './brush-order.js';
import { dayParts, MIDDAY_FROM_HOUR, EVENING_OF_THREE_HOUR, sessionStart, slotOf } from './week-history.js';
import { formatClock, formatDayMonth, formatWeekday } from './locale.js';
import { CHARGING_UNTIL, chargingUntil } from './charging.js';
import { chipsPositionImage } from './editor-pictures.js';

// The people of a shared brush, in the preview of whose session was whose.
const PEOPLE_COLORS = ['#0089b3', '#8250c4', '#c25a00', '#2e7d32'];
const PREVIEW_DAYS = 14;
const PREVIEW_UNCLEAR = 3;

export class ToothbrushCardEditor extends LitElement {

    static get properties() {
        return {
            hass: { attribute: false },
            _config: { state: true },
            _dragIndex: { state: true },
            _overIndex: { state: true },
            _rule: { state: true },
            _ruleDraft: { state: true },
            _ruleNote: { state: true },
            _ruleOpen: { state: true },
        };
    }

    constructor() {
        super();
        this._dragIndex = -1;
        this._overIndex = -1;
        // Whose session is whose on a shared brush: `_rule` as stored for the handle, not
        // part of this card's config; `_ruleDraft` while it is being changed.
        this._unwatchRule();
    }

    disconnectedCallback() {
        super.disconnectedCallback?.();
        this._unwatchRule();
    }

    setConfig(config) {
        if (this._ruleFor && this._ruleFor !== config.device_id) this._unwatchRule();
        this._config = config;
    }

    get _sectorOrder() {
        const numSectors = this._getNumSectors();
        const defaultOrder = numSectors === 6 ? SEXTANT_ZONES : QUADRANT_ZONES;
        if (this._config.sector_order?.length === numSectors) {
            return [...this._config.sector_order];
        }
        return [...defaultOrder];
    }

    _getNumSectors() {
        if (this._config?.num_sectors) return this._config.num_sectors;
        return this._getEntityNumSectors();
    }

    _getEntityNumSectors() {
        if (!this.hass || !this._config?.device_id) return 4;
        for (const entityId in this.hass.entities) {
            const entity = this.hass.entities[entityId];
            if (entity.device_id === this._config.device_id &&
                entity.translation_key === 'number_of_sectors') {
                return parseInt(this.hass.states[entityId]?.state) || 4;
            }
        }
        return 4;
    }

    _hasSectorEntity() {
        if (!this.hass || !this._config?.device_id) return false;
        return Object.values(this.hass.entities).some(
            e => e.device_id === this._config.device_id && e.translation_key === 'sector'
        );
    }

    /**
     * The handle's own ring colour, if this device reports one. Read through
     * the card's own reader, so the hint can never promise an accent the card
     * would not paint.
     */
    _ringColor() {
        if (!this.hass || !this._config?.device_id) return null;
        return readRingColor(this.hass, this._deviceIds());
    }

    _hasVerdictSource() {
        if (!this.hass || !this._config?.device_id) return false;
        // Resolved the same way the card resolves it, rather than by a rule
        // of its own: a switch shown for a device whose verdict the card
        // would never render is a control that does nothing.
        const ids = this._deviceIds();
        // A handle that reports neither can still be given a verdict the card
        // works out itself - but only from its own record of the session, so
        // that entity is what makes the switch worth showing.
        return !!(ids.smiley || ids.score || ids.last_session);
    }

    /** Whether the sessions of this device say which brush head was on. */
    _filesHeads() {
        if (!this.hass || !this._config?.device_id) return false;
        return filesHeads(this._deviceIds());
    }

    /** Whether they can be told apart by the order people brush in instead. */
    _usesOrder() {
        if (!this.hass || !this._config?.device_id) return false;
        return usesOrder(this._deviceIds());
    }

    _watchRule() {
        const id = this._config.device_id;
        if (this.isConnected === false || this._ruleFor === id) return;
        this._unwatchRule();
        this._ruleFor = id;
        this._endRule = watchRule(this.hass, id, (rule, supported) => {
            this._rule = rule;
            this._ruleSupported = supported;
        });
        this._endSessions = onSessions((device) => { if (device === id) this.requestUpdate(); });
    }

    _unwatchRule() {
        this._endRule?.();
        this._endRule = null;
        this._endSessions?.();
        this._endSessions = null;
        this._ruleFor = null;
        // undefined: not answered yet.
        this._rule = undefined;
        this._ruleSupported = true;
        this._ruleDraft = null;
        this._ruleNote = null;
        // Opened or shut by hand; until then open while nothing is set up.
        this._ruleOpen = null;
    }

    /** The rule on screen: as being changed, as stored, or begun with this card's person. */
    _shownRule() {
        return this._ruleDraft || this._rule
            || { mode: 'time', order: this._config.person ? [this._config.person] : [], fewer: {}, times: {} };
    }

    _changeRule(order, fewer = this._shownRule().fewer) {
        // Somebody taken out is taken out everywhere. A choice begun but not
        // finished is kept while editing; only a whole one is saved.
        const kept = {};
        for (let n = 1; n < order.length; n++) {
            kept[n] = (fewer[n] || []).filter((p) => order.includes(p));
        }
        this._draftRule({ order, fewer: kept });
    }

    _draftRule(change) {
        this._ruleDraft = { ...this._shownRule(), ...change };
        this._ruleNote = null;
        this._ruleOpen = true;
    }

    /** Somebody's time, `i` 0 from and 1 until; both empty for none. */
    _setTime(person, part, i, value) {
        const { times = {} } = this._shownRule();
        const time = [...(times[person]?.[part] || ['', ''])];
        time[i] = value;
        this._draftRule({ times: { ...times, [person]: { ...times[person], [part]: time } } });
    }

    _moveInRule(i, by) {
        const order = [...this._shownRule().order];
        [order[i], order[i + by]] = [order[i + by], order[i]];
        this._changeRule(order);
    }

    /** Who it was when only `n` brushed: tapped on or off, the first one tapped gives way. */
    _pickFewer(n, person) {
        const { order, fewer } = this._shownRule();
        const now = fewer[n] || [];
        const picked = person === null ? []
            : now.includes(person) ? now.filter((p) => p !== person) : [...now, person].slice(-n);
        this._changeRule(order, { ...fewer, [n]: picked });
    }

    async _saveRule() {
        if (this._ruleSaving) return;
        this._ruleSaving = true;
        const id = this._config.device_id;
        const draft = this._shownRule();
        let note = 'heads_saved';
        try {
            await saveRule(this.hass, id, cleanRule(draft));
            // Changed again meanwhile: that is still to save.
            if (this._ruleDraft === draft) this._ruleDraft = null;
        } catch (e) {
            console.warn('toothbrush-card: the brushing order was not saved', e);
            note = 'heads_failed';
        }
        this._ruleSaving = false;
        if (this._config.device_id === id) this._ruleNote = note;
    }

    /** The people sharing the handle: once for all its cards, with a button of its own. */
    _renderRule() {
        this._watchRule();
        if (!this._config.person && !this._rule && !this._ruleDraft) return '';
        const text = (key) => t(this.hass, key);
        const box = (content) => html`<div class="field rule-box">
            <div class="rule-title">${text('order_title')}</div>${content}</div>`;
        if (this._rule === undefined) return box('');
        if (!this._ruleSupported) return box(html`<div class="rule-note">${text('order_unsupported')}</div>`);
        const rule = this._shownRule();
        const { order } = rule;
        const byTime = rule.mode === 'time';
        const admin = this.hass.user?.is_admin !== false;
        const name = (p) => this.hass.states[p]?.attributes?.friendly_name || p.replace(/^person\./, '');
        const open = this._ruleOpen ?? !this._rule;
        const head = html`<button class="rule-head" aria-expanded="${open}" @click=${() => { this._ruleOpen = !open; }}>
            <span class="rule-title">${text('order_title')}</span>
            ${open ? '' : html`<span class="rule-note">${text(byTime ? 'order_by_time' : 'order_by_order')} · ${order.map(name).join(', ')}${
                this._ruleDraft ? ` · ${text('order_unsaved')}` : ''}</span>`}
            <span class="rule-fold" aria-hidden="true">${open ? '▴' : '▾'}</span></button>`;
        if (!open) return html`<div class="field rule-box ${this._ruleDraft ? 'unsaved' : ''}">${head}</div>`;
        const problem = byTime ? timeProblem(rule) : null;
        const half = !byTime && order.some((_, n) => n && rule.fewer[n]?.length && rule.fewer[n].length < n);
        // One alone needs no rule; nobody takes it away.
        const ready = !!this._ruleDraft && order.length !== 1 && !half && !(problem && order.length);
        const wrong = problem && html`${problem.part ? `${text(`week_${problem.part}`)}: ` : ''}${text(problem.key)
            .replace('{name}', name(problem.who[0])).replace('{other}', problem.who[1] ? name(problem.who[1]) : '')}`;
        const mode = (key, on) => html`<button class="rule-mode ${on ? 'on' : ''}" aria-pressed="${on}" ?disabled=${!admin}
            @click=${() => { if (!on) this._draftRule({ mode: key }); }}>${text(`order_by_${key}`)}</button>`;
        return html`<div class="field rule-box ${this._ruleDraft ? 'unsaved' : ''}">${head}
            <div class="rule-note">${text('order_note')}</div>
            <div class="rule-modes" role="group">${mode('time', byTime)}${mode('order', !byTime)}</div>
            <div class="rule-note">${text(byTime ? 'order_by_time_hint' : 'order_by_order_hint')}</div>
            ${order.map((p, i) => html`<div class="rule-row">
                <span class="rule-no" style="background: ${PEOPLE_COLORS[i]}">${byTime ? name(p).charAt(0).toUpperCase() : i + 1}</span>
                <span class="rule-who">${name(p)} ${byTime ? '' : html`<span>${text(i ? 'order_next' : 'order_first')}</span>`}</span>
                ${admin ? html`
                    ${byTime ? '' : html`
                    <button class="rule-btn" ?disabled=${!i} title="${text('order_up')}" aria-label="${text('order_up')}: ${name(p)}"
                        @click=${() => this._moveInRule(i, -1)}>↑</button>
                    <button class="rule-btn" ?disabled=${i === order.length - 1} title="${text('order_down')}" aria-label="${text('order_down')}: ${name(p)}"
                        @click=${() => this._moveInRule(i, 1)}>↓</button>`}
                    <button class="rule-btn" aria-label="${text('heads_remove')}: ${name(p)}"
                        @click=${() => this._changeRule(order.filter((x) => x !== p))}>${text('heads_remove')}</button>` : ''}
            </div>
            ${byTime ? this._renderTimes(p, name(p), rule.times?.[p], problem, admin) : ''}`)}
            ${/* A new one each time: the picker goes on showing who was just added. */''}
            ${admin && order.length < MAX_PEOPLE ? keyed(order.join(), html`<ha-selector
                .hass=${this.hass}
                .selector=${{ entity: { filter: { domain: 'person' }, exclude_entities: order } }}
                .required=${false}
                .value=${''}
                .label=${text('order_add')}
                @value-changed=${(ev) => {
                    ev.stopPropagation?.();
                    const p = ev.detail.value;
                    if (p && !order.includes(p)) this._changeRule([...order, p]);
                }}
            ></ha-selector>`) : ''}
            ${byTime || order.length < 2 ? '' : this._renderFewer(rule, name, admin)}
            ${this._renderPreview(rule, name)}
            ${admin && this._ruleDraft ? html`<div class="rule-warn">${text('order_unsaved_hint')}</div>` : ''}
            ${admin ? html`<div class="rule-end">
                <span class="rule-note" role="status">${order.length === 1 ? text('order_two') : half ? text('order_half')
                    : wrong && order.length ? wrong
                    : this._ruleNote ? text(this._ruleNote) : ''}</span>
                <button class="rule-btn save" ?disabled=${!ready} @click=${() => this._saveRule()}>${text('order_save')}</button>
            </div>` : html`<div class="rule-note">${text('order_admin')}</div>`}</div>`;
    }

    /** When somebody brushes, in the morning and in the evening. */
    _renderTimes(person, name, times, problem, admin) {
        const text = (key) => t(this.hass, key);
        // The clock in the field follows the theme on screen, not the system's.
        const scheme = this.hass.themes?.darkMode ? 'dark' : 'light';
        return html`<div class="rule-times" style="color-scheme: ${scheme}">${PARTS.map((part) => {
            const bad = problem?.part === part && problem.who.includes(person);
            const field = (i) => html`<input type="time" class="${bad ? 'bad' : ''}" .value=${times?.[part]?.[i] || ''} ?disabled=${!admin}
                aria-label="${name}, ${text(`week_${part}`)}, ${text(i ? 'order_until' : 'order_from')}" aria-invalid="${bad}"
                @change=${(ev) => this._setTime(person, part, i, ev.target.value)}>`;
            return html`<div class="rule-time"><span class="rule-part">${text(`week_${part}`)}</span><span class="rule-span">${field(0)}<span>–</span>${field(1)}</span></div>`;
        })}</div>`;
    }

    /** Who it was when not everybody brushed: left unclear unless said, so out of the way. */
    _renderFewer({ order, fewer }, name, admin) {
        const text = (key) => t(this.hass, key);
        const counts = order.slice(1).map((_, i) => i + 1);
        const said = counts.some((n) => fewer[n]?.length);
        return html`<details class="rule-fewer">
            <summary>${text('order_when_fewer')}${said ? '' : `: ${text('order_open')}`}</summary>
            ${counts.map((n) => {
                const picked = fewer[n] || [];
                const chip = (label, on, person) => html`<button class="rule-btn ${on ? 'on' : ''}" aria-pressed="${on}"
                    ?disabled=${!admin} @click=${() => this._pickFewer(n, person)}>${label}</button>`;
                return html`<div class="rule-ask">${text(n === 1 ? 'order_one' : 'order_some').replace('{n}', n)}</div>
                    <div class="rule-chips">${order.map((p) => chip(name(p), picked.includes(p), p))}${
                        chip(text('order_open'), !picked.length, null)}</div>`;
            })}</details>`;
    }

    /** The rule tried out on the last sessions, before it is saved. */
    _renderPreview(rule, name) {
        const now = Date.now();
        const from = now - PREVIEW_DAYS * 86400000;
        // What the rule itself makes of them, without what was put right by hand.
        const sessions = heldSessions(this._config.device_id).filter((s) => s.endedAt >= from)
            .map(({ person, ...s }) => s);
        if (!sessions.length || !rule.order.length) return '';
        const text = (key) => t(this.hass, key);
        const { order } = rule;
        const list = assignSessions(sessions, rule.mode === 'time' ? rule : cleanRule(rule), now, true,
            dayParts(this._config));
        const bar = (part) => {
            const [first, last] = PART_MINUTES[part];
            const x = (minute) => (((minute - first) / (last - first)) * 100).toFixed(1);
            const clock = (minute) => formatClock(this.hass, new Date(2026, 0, 1, 0, minute).getTime());
            return html`<div class="rule-note">${text(`week_${part}`)}</div>
                <div class="rule-bar">${rule.mode !== 'time' ? '' : order.map((p, i) => {
                    const w = windowOf(part, rule.times?.[p]?.[part]);
                    return w ? html`<span class="rule-band" style="left: ${x(w[0])}%; width: ${(x(w[1]) - x(w[0])).toFixed(1)}%; background: ${PEOPLE_COLORS[i]}"></span>` : '';
                })}${list.filter((s) => slotOf(sessionStart(s)).part === part).map((s, i) => {
                    const d = new Date(sessionStart(s));
                    let minute = d.getHours() * 60 + d.getMinutes();
                    if (minute < first) minute += 1440;
                    // In four rows, or sessions at the same time of day hide one another.
                    return html`<span class="rule-dot ${s.who ? '' : 'open'}" title="${formatClock(this.hass, d.getTime())} · ${s.who ? name(s.who) : text(s.why)}"
                        style="left: ${x(minute)}%; top: ${4 + (i % 4) * 5}px;${s.who ? ` background: ${PEOPLE_COLORS[order.indexOf(s.who)]}` : ''}"></span>`;
                })}</div>
                <div class="rule-axis"><span>${clock(first)}</span><span>${clock((first + last) / 2)}</span><span>${clock(last)}</span></div>`;
        };
        // Which ones and why, in words: the bars only say so on hovering.
        const unclear = rule.mode === 'time' || cleanRule(rule) ? list.filter((s) => !s.who) : [];
        const count = (who) => list.filter((s) => s.who === who).length;
        return html`<div class="rule-preview">
            <div class="rule-ask">${text('order_preview')}</div>
            ${PARTS.map(bar)}
            <div class="rule-sums">${order.map((p, i) => html`<span><span class="rule-key" style="background: ${PEOPLE_COLORS[i]}"></span>${name(p)} ${count(p)}</span>`)}
                <span><span class="rule-key open"></span>${text('order_open')} ${count(null)}</span></div>
            ${unclear.length ? html`<ul class="rule-unclear">${unclear.slice(-PREVIEW_UNCLEAR).reverse().map((s) => {
                const at = sessionStart(s);
                return html`<li>${formatWeekday(this.hass, at)} ${formatDayMonth(this.hass, at)}, ${formatClock(this.hass, at)} · ${text(s.why)}</li>`;
            })}${unclear.length > PREVIEW_UNCLEAR ? html`<li>+${unclear.length - PREVIEW_UNCLEAR}</li>` : ''}</ul>` : ''}
        </div>`;
    }

    /** Whether this device keeps a record of its own sessions. */
    _hasSessionRecord() {
        if (!this.hass || !this._config?.device_id) return false;
        return !!this._deviceIds().last_session;
    }

    /**
     * Whether a session could be reconstructed from stored readings.
     *
     * The rebuild works off the elapsed-time reading or the brushing switch, so
     * a device with neither has nothing to rebuild from and the switch would do nothing.
     */
    _canRebuildFromHistory() {
        if (!this.hass || !this._config?.device_id) return false;
        const ids = this._deviceIds();
        return !!(ids.duration || ids.brushing_switch);
    }

    _fireConfig(config) {
        this.dispatchEvent(new CustomEvent('config-changed', {
            bubbles: true, composed: true,
            detail: { config },
        }));
    }

    _valueChanged(key, value) {
        const newConfig = { ...this._config, [key]: value };
        if (value === '' || value === undefined) delete newConfig[key];
        this._config = newConfig;
        this._fireConfig(newConfig);
    }

    // Whether the recap is shown at all - its own switch, so that the
    // dropdown below is only ever about how long. An off state hidden in a
    // list of durations reads as one duration among many, which it is not.
    _recapEnabled() {
        return this._config.hold_completed !== false;
    }

    // Configs written before the switch existed carry `hold_completed:false`
    // and are read by it unchanged - the key means what it always meant.
    _recapEnabledChanged(enabled) {
        const newConfig = { ...this._config };
        delete newConfig.hold_completed;
        if (!enabled) newConfig.hold_completed = false;
        this._config = newConfig;
        this._fireConfig(newConfig);
    }

    // The dropdown is now only the duration: '0.5' (default) writes no key,
    // anything else `hold_duration` in hours.
    _holdValue() {
        return this._config.hold_duration !== undefined
            ? String(this._config.hold_duration)
            : '0.5';
    }

    // The view while nobody brushes. The week is the default and writes no
    // key; the other two are written out.
    _idleViewValue() {
        return ['teeth', 'today'].includes(this._config.idle_view) ? this._config.idle_view : 'week';
    }

    // The full card is the default and writes no key.
    _viewChanged(value) {
        this._valueChanged('view', ['tile', 'today', 'week'].includes(value) ? value : '');
    }

    _idleViewChanged(value) {
        this._valueChanged('idle_view', value === 'teeth' || value === 'today' ? value : '');
    }

    /** Two or three a day, and another number where the YAML has one. */
    _dailySessionsOptions() {
        const counts = [...new Set([2, 3, Number(this._config.daily_sessions) || 2])].sort((a, b) => a - b);
        return counts.map((n) => ({ value: String(n), label: n === 2 || n === 3
            ? `${n} (${dayParts({ daily_sessions: n }).map(({ part }) => t(this.hass, `week_${part}`)).join(', ')})`
            : String(n) }));
    }

    // Two is the default and writes no key; midday has hours only among three.
    _dailySessionsChanged(value) {
        const count = Number(value) || 2;
        const newConfig = { ...this._config };
        delete newConfig.daily_sessions;
        if (count !== 2) newConfig.daily_sessions = count;
        if (count !== 3) {
            delete newConfig.midday_from;
            delete newConfig.evening_from;
        }
        this._config = newConfig;
        this._fireConfig(newConfig);
    }

    /** Full hours from `first` to `last`, as the clock of the language has them. */
    _hourOptions(first, last) {
        return Array.from({ length: last - first + 1 }, (_, i) => ({ value: String(first + i),
            label: formatClock(this.hass, new Date(2026, 0, 1, first + i).getTime()) }));
    }

    /** `key`: midday_from or evening_from. The other one gives way where they would cross. */
    _middayChanged(key, value) {
        // A cleared dropdown says nothing.
        if (!value) return;
        let [, { from }, { from: until }] = dayParts(this._config);
        if (key === 'midday_from') {
            from = Number(value);
            until = Math.max(until, from + 1);
        } else {
            until = Number(value);
            from = Math.min(from, until - 1);
        }
        const newConfig = { ...this._config };
        delete newConfig.midday_from;
        delete newConfig.evening_from;
        if (from !== MIDDAY_FROM_HOUR) newConfig.midday_from = from;
        if (until !== EVENING_OF_THREE_HOUR) newConfig.evening_from = until;
        this._config = newConfig;
        this._fireConfig(newConfig);
    }

    _renderDailySessions() {
        const parts = dayParts(this._config);
        const select = (options, label, value, changed, indented = false) => html`
            <div class="${indented ? 'field indented' : 'field'}">
                <ha-selector
                    .hass=${this.hass}
                    .selector=${{ select: { mode: 'dropdown', options } }}
                    .label=${t(this.hass, label)}
                    .value=${value}
                    @value-changed=${(ev) => changed(ev.detail.value)}
                ></ha-selector>
            </div>`;
        return html`${select(this._dailySessionsOptions(), 'config_daily_sessions',
            String(Number(this._config.daily_sessions) || 2), (value) => this._dailySessionsChanged(value))}
            ${parts.length !== 3 ? '' : html`
                ${select(this._hourOptions(4, 22), 'config_midday_from', String(parts[1].from),
                    (value) => this._middayChanged('midday_from', value), true)}
                ${select(this._hourOptions(5, 23), 'config_evening_from', String(parts[2].from),
                    (value) => this._middayChanged('evening_from', value), true)}`}`;
    }

    /**
     * Whether the brush can say it is charging. A state that lists its
     * options without it never will, and the section would do nothing.
     */
    _reportsCharging() {
        if (!this.hass || !this._config?.device_id) return false;
        const options = this.hass.states[this._deviceIds().base_entity]?.attributes?.options;
        return !Array.isArray(options)
            || options.some((o) => ['charging', 'charge'].includes(String(o).toLowerCase()));
    }

    _chargingUntilChanged(value) {
        this._valueChanged('charging_until', Number(value) === CHARGING_UNTIL ? '' : value);
    }

    // The end screen of the day views: '20' (default) writes no key,
    // anything else `summary_duration` in seconds.
    _summaryValue() {
        return this._config.summary_duration !== undefined
            ? String(this._config.summary_duration) : '20';
    }

    _summaryChanged(value) {
        const newConfig = { ...this._config };
        delete newConfig.summary_duration;
        if (value !== undefined && value !== '20') newConfig.summary_duration = Number(value);
        this._config = newConfig;
        this._fireConfig(newConfig);
    }

    _holdChanged(value) {
        const newConfig = { ...this._config };
        delete newConfig.hold_duration;
        if (value !== undefined && value !== '0.5') {
            newConfig.hold_duration = Number(value);
        }
        this._config = newConfig;
        this._fireConfig(newConfig);
    }

    _deviceOptions() {
        const seen = new Map();
        for (const entityId in this.hass.entities) {
            const entity = this.hass.entities[entityId];
            if (!entity.device_id || seen.has(entity.device_id)) continue;
            if (!isMainStateEntity(entity)) continue;
            const device = this.hass.devices?.[entity.device_id];
            seen.set(entity.device_id, device?.name_by_user || device?.name || entity.device_id);
        }
        const options = [...seen.entries()]
            .map(([value, label]) => ({ value, label }))
            .sort((a, b) => a.label.localeCompare(b.label));
        // Keep a manually configured device_id visible instead of "Unknown
        // device selected", even if it doesn't qualify above.
        const current = this._config.device_id;
        if (current && !seen.has(current)) {
            const device = this.hass.devices?.[current];
            options.push({ value: current, label: device?.name_by_user || device?.name || current });
        }
        return options;
    }

    _deviceChanged(ev) {
        const deviceId = ev.detail.value;
        const newConfig = { ...this._config, device_id: deviceId };
        delete newConfig.sector_order;
        delete newConfig.num_sectors;
        this._config = newConfig;
        this._fireConfig(newConfig);
    }

    // --- Drag & Drop ---
    _dragStart(ev, index) {
        this._dragIndex = index;
        ev.dataTransfer.effectAllowed = 'move';
    }

    _dragOver(ev, index) {
        ev.preventDefault();
        ev.dataTransfer.dropEffect = 'move';
        if (index !== this._overIndex) {
            this._overIndex = index;
        }
    }

    _drop(ev, index) {
        ev.preventDefault();
        if (this._dragIndex === -1 || this._dragIndex === index) {
            this._dragIndex = -1;
            this._overIndex = -1;
            return;
        }
        const order = this._sectorOrder;
        const [moved] = order.splice(this._dragIndex, 1);
        order.splice(index, 0, moved);
        this._dragIndex = -1;
        this._overIndex = -1;
        this._valueChanged('sector_order', order);
    }

    _moveItem(index, direction) {
        const target = index + direction;
        const order = this._sectorOrder;
        if (target < 0 || target >= order.length) return;
        [order[index], order[target]] = [order[target], order[index]];
        this._valueChanged('sector_order', order);
    }

    _dragEnd() {
        this._dragIndex = -1;
        this._overIndex = -1;
    }

    _resetOrder() {
        const newConfig = { ...this._config };
        delete newConfig.sector_order;
        this._config = newConfig;
        this._fireConfig(newConfig);
    }

    _numSectorsChanged(value) {
        const parsed = parseInt(value);
        const entityValue = this._getEntityNumSectors();
        const newConfig = { ...this._config };
        if (parsed && parsed !== entityValue) {
            newConfig.num_sectors = parsed;
        } else {
            delete newConfig.num_sectors;
        }
        delete newConfig.sector_order;
        this._config = newConfig;
        this._fireConfig(newConfig);
    }

    // --- Layout (property placement) ---
    _deviceIds() {
        if (!this.hass || !this._config?.device_id) return {};
        return findDeviceEntities(this.hass, this._config.device_id);
    }

    // Effective layout as fixed-length editor slots: chips padded to 4, all four
    // corner keys present (empty string = unset). Resolved for the device so the
    // shared contact slot reads as the reading it actually has (intensity vs
    // pressure).
    _editorLayout() {
        const ids = this._deviceIds();
        const avail = this._availableSet(ids);
        const eff = resolveLayoutForDevice(normalizeLayout(this._config), ids);
        // Drop readings the device doesn't have so the editor never shows a slot
        // filled with something that can't render (e.g. the default head corner
        // on a handle without a brush-head sensor).
        const availChips = eff.chips.filter(p => avail.has(p));
        const chips = [0, 1, 2, 3].map(i => availChips[i] || '');
        const corners = {};
        for (const k of CORNER_SLOTS) corners[k] = avail.has(eff.corners[k]) ? eff.corners[k] : '';
        return { chips, corners };
    }

    // Properties already placed in a slot other than `except` — excluded from
    // that slot's menu so every reading is used at most once.
    _usedElsewhere(except) {
        const L = this._editorLayout();
        const used = new Set();
        L.chips.forEach((p, i) => { if (p && `chip${i}` !== except) used.add(p); });
        for (const k of CORNER_SLOTS) { if (L.corners[k] && `corner${k}` !== except) used.add(L.corners[k]); }
        return used;
    }

    // Readings this device actually provides — everything else is hidden from
    // the menus so we never offer a chip that could not render. Pressure and
    // intensity are offered independently whenever the device exposes them (some
    // handles report both), so either can be placed.
    _availableSet(ids) {
        const a = new Set();
        if (ids.battery) a.add('battery');
        if (ids.pressure_state || ids.pressure) a.add('pressure');
        if (ids.intensity) a.add('intensity');
        if (ids.mode || ids.mode_select) a.add('mode');
        if (ids.score) a.add('score');
        // Oral-B fills the same slot with its day counter where there is no
        // wear reading, and offers brushing time as a second placeable one.
        if (ids.brushhead_wear || ids.refill_days || ids.head_age) a.add('brush_head');
        if (ids.refill_brushing_time) a.add('head_time');
        if (ids.brushhead_type) a.add('head_type');
        if (ids.battery_time) a.add('battery_time');
        return a;
    }

    _propLabel(prop) {
        // The head slot is named for what it will actually show: a wear
        // percentage on a handle that reports one, Oral-B's day counter
        // otherwise. Picking the wrong name would make the editor describe a
        // reading the card is not going to draw.
        if (prop === 'brush_head') {
            const ids = this._deviceIds();
            return t(this.hass, !ids.brushhead_wear && (ids.refill_days || ids.head_age)
                ? 'chip_head_days' : 'chip_head') || prop;
        }
        return t(this.hass, 'chip_' + prop) || prop;
    }

    _propOptions(current, usedElsewhere, avail) {
        const opts = [{ value: 'none', label: t(this.hass, 'layout_none') || '—' }];
        for (const p of LAYOUT_PROPS) {
            if (p !== current && !avail.has(p)) continue;
            if (p === current || !usedElsewhere.has(p)) {
                opts.push({ value: p, label: this._propLabel(p) });
            }
        }
        return opts;
    }

    _writeLayout(L) {
        const chips = L.chips.filter(Boolean);
        const corners = {};
        for (const k of CORNER_SLOTS) { if (L.corners[k]) corners[k] = L.corners[k]; }
        const newConfig = { ...this._config, layout: { chips, corners } };
        this._config = newConfig;
        this._fireConfig(newConfig);
    }

    _layoutChipChanged(i, value) {
        const L = this._editorLayout();
        L.chips[i] = value === 'none' ? '' : value;
        this._writeLayout(L);
    }

    _layoutCornerChanged(pos, value) {
        const L = this._editorLayout();
        L.corners[pos] = value === 'none' ? '' : value;
        this._writeLayout(L);
    }

    _resetLayout() {
        const newConfig = { ...this._config };
        delete newConfig.layout;
        this._config = newConfig;
        this._fireConfig(newConfig);
    }

    get _hasCustomOptions() {
        return Object.keys(this._config).some(k => k !== 'type' && k !== 'device_id');
    }

    _resetAll() {
        if (!confirm(t(this.hass, 'config_reset_all_confirm'))) return;
        const newConfig = { type: this._config.type };
        if (this._config.device_id) newConfig.device_id = this._config.device_id;
        this._config = newConfig;
        this._fireConfig(newConfig);
    }

    _colorField(key, labelKey, fallback) {
        const value = this._config[key] || '';
        return html`
            <div class="field">
                <div class="section-label">
                    <span>${t(this.hass, labelKey)}</span>
                    ${value ? html`
                        <button class="reset-btn" @click=${() => this._valueChanged(key, '')}>Reset</button>
                    ` : ''}
                </div>
                <div class="color-field">
                    <input type="color" class="color-input"
                           .value=${value || fallback}
                           @input=${(ev) => this._valueChanged(key, ev.target.value)}>
                    <ha-input
                        .value=${value}
                        .placeholder=${fallback}
                        @input=${(ev) => this._valueChanged(key, ev.target.value)}
                    ></ha-input>
                </div>
            </div>
        `;
    }

    // The three tooth colors as one compact row under a shared heading;
    // the heading's Reset clears all of them.
    _colorRow() {
        const items = [
            ['tooth_color', 'color_tooth', '#d1d5db'],
            ['active_color', 'color_active', '#93c5fd'],
            ['done_color', 'color_done', '#bbf7d0'],
        ];
        const anySet = items.some(([key]) => this._config[key]);
        return html`
            <div class="field">
                <div class="section-label">
                    <span>${t(this.hass, 'config_tooth_colors')}</span>
                    ${anySet ? html`
                        <button class="reset-btn" @click=${this._resetColors}>Reset</button>
                    ` : ''}
                </div>
                <div class="color-row">
                    ${items.map(([key, labelKey, fallback]) => html`
                        <div class="color-item">
                            <input type="color" class="color-input"
                                   .value=${this._config[key] || fallback}
                                   @input=${(ev) => this._valueChanged(key, ev.target.value)}>
                            <span class="color-item-lbl">${t(this.hass, labelKey)}</span>
                        </div>
                    `)}
                </div>
            </div>
        `;
    }

    _resetColors = () => {
        const newConfig = { ...this._config };
        delete newConfig.tooth_color;
        delete newConfig.active_color;
        delete newConfig.done_color;
        this._config = newConfig;
        this._fireConfig(newConfig);
    };

    _renderLayoutSection() {
        const L = this._editorLayout();
        const avail = this._availableSet(this._deviceIds());
        const posLabels = {
            top_left: 'pos_top_left', top_right: 'pos_top_right',
            bottom_left: 'pos_bottom_left', bottom_right: 'pos_bottom_right',
        };
        const selector = (options) => ({ select: { mode: 'dropdown', options } });
        // The position of the chips is picked from pictures: a dropdown like the
        // slots around it was easily missed. A Home Assistant without the boxes
        // still shows a dropdown.
        const teeth = this._config.tooth_style !== 'none';
        // Each corner's list stands where the corner is, around what the card shows.
        const corner = (k) => html`
            <div class="field">
                <ha-selector
                    .hass=${this.hass}
                    .selector=${selector(this._propOptions(L.corners[k], this._usedElsewhere('corner' + k), avail))}
                    .label=${t(this.hass, posLabels[k])}
                    .value=${L.corners[k] || 'none'}
                    @value-changed=${(ev) => this._layoutCornerChanged(k, ev.detail.value)}
                ></ha-selector>
            </div>`;
        return html`
            <div class="group-label">
                <span>${t(this.hass, 'config_layout')}</span>
                <button class="reset-btn" ?disabled=${!this._config.layout}
                        @click=${this._resetLayout}>Reset</button>
            </div>
            <div class="sector-mode-hint">${t(this.hass, 'config_layout_hint')}</div>

            <div class="sub-label">${t(this.hass, 'config_layout_chips')}</div>
            <div class="field">
                <ha-selector
                    .hass=${this.hass}
                    .selector=${{ select: { mode: 'box', box_max_columns: 2, options: [
                        { value: 'top', label: t(this.hass, 'chips_position_top'), image: chipsPositionImage('top', teeth) },
                        { value: 'bottom', label: t(this.hass, 'chips_position_bottom'), image: chipsPositionImage('bottom', teeth) },
                    ] } }}
                    .label=${t(this.hass, 'config_chips_position')}
                    .value=${this._config.chips_position === 'bottom' ? 'bottom' : 'top'}
                    @value-changed=${(ev) => this._valueChanged('chips_position', ev.detail.value === 'bottom' ? 'bottom' : '')}
                ></ha-selector>
            </div>
            ${[0, 1, 2, 3].map(i => html`
                <div class="field">
                    <ha-selector
                        .hass=${this.hass}
                        .selector=${selector(this._propOptions(L.chips[i], this._usedElsewhere('chip' + i), avail))}
                        .label=${`${t(this.hass, 'config_layout_chip')} ${i + 1}`}
                        .value=${L.chips[i] || 'none'}
                        @value-changed=${(ev) => this._layoutChipChanged(i, ev.detail.value)}
                    ></ha-selector>
                </div>
            `)}

            <div class="sub-label">${t(this.hass, 'config_layout_corners')}</div>
            <div class="corner-map">
                ${CORNER_SLOTS.slice(0, 2).map(corner)}
                <svg class="corner-middle" viewBox="0 0 120 104" aria-hidden="true">${teeth
                    ? svg`<circle cx="60" cy="52" r="42" stroke-width="11" stroke-dasharray="13.3 3.19"/>`
                    : svg`<path d="M36 44H84" stroke-width="22" stroke-linecap="round"/><path d="M8 78H112" stroke-width="6" stroke-linecap="round"/>`}</svg>
                ${CORNER_SLOTS.slice(2).map(corner)}
            </div>
        `;
    }

    // Own section: how readings are displayed, as opposed to the layout
    // section, which is about where they sit.
    _renderValueDisplaySection() {
        const ids = this._deviceIds();
        if (!this._availableSet(ids).has('brush_head')) return '';
        return html`
            <div class="group-label">${t(this.hass, 'group_value_display')}</div>
            <div class="sector-mode-hint">${t(this.hass, 'config_value_display_hint')}</div>
            <div class="field">
                <ha-selector
                    .hass=${this.hass}
                    .selector=${{ select: { mode: 'dropdown', options: [
                        { value: 'remaining', label: t(this.hass, 'head_display_remaining') },
                        { value: 'used', label: t(this.hass, 'head_display_used') },
                        ...(ids?.brushhead_sessions
                            ? [{ value: 'sessions', label: t(this.hass, 'head_display_sessions') }]
                            : []),
                    ] } }}
                    .label=${t(this.hass, 'config_head_display')}
                    .value=${this._config.head_display || 'remaining'}
                    @value-changed=${(ev) => this._headDisplayChanged(ev.detail.value)}
                ></ha-selector>
            </div>
        `;
    }

    // 1 is the default and maps to no config key.
    _scaleChanged(value) {
        const newConfig = { ...this._config };
        const n = Number(value);
        if (!Number.isFinite(n) || n === 1) {
            delete newConfig.scale;
        } else {
            newConfig.scale = Math.round(n * 10) / 10;
        }
        this._config = newConfig;
        this._fireConfig(newConfig);
    }

    // 'slim' is the default and maps to no config key.
    _progressSizeChanged(value) {
        const newConfig = { ...this._config };
        if (!value || value === 'slim') {
            delete newConfig.progress_size;
        } else {
            newConfig.progress_size = value;
        }
        this._config = newConfig;
        this._fireConfig(newConfig);
    }

    // 'remaining' is the default and maps to no config key.
    _headDisplayChanged(value) {
        const newConfig = { ...this._config };
        if (!value || value === 'remaining') {
            delete newConfig.head_display;
        } else {
            newConfig.head_display = value;
        }
        this._config = newConfig;
        this._fireConfig(newConfig);
    }

    render() {
        if (!this.hass || !this._config) return html``;

        const order = this._sectorOrder;
        const numSectors = this._getNumSectors();
        const defaultOrder = numSectors === 6 ? SEXTANT_ZONES : QUADRANT_ZONES;
        const isCustom = this._config.sector_order?.length === numSectors &&
            JSON.stringify(this._config.sector_order) !== JSON.stringify(defaultOrder);
        // The today and week cards have no teeth, readings or charging view: their options
        // are left out, but stay in the config for a change back.
        const full = !['today', 'week'].includes(this._config.view);

        return html`
            <div class="editor">
                <div class="group-label">${t(this.hass, 'group_device')}</div>
                <div class="field">
                    <ha-selector
                        .hass=${this.hass}
                        .selector=${{ select: { mode: 'dropdown', options: this._deviceOptions() } }}
                        .value=${this._config.device_id || ''}
                        .label=${t(this.hass, 'config_device') || 'Device'}
                        @value-changed=${this._deviceChanged}
                    ></ha-selector>
                </div>
                <div class="field">
                    <ha-selector
                        .hass=${this.hass}
                        .selector=${{ select: { mode: 'dropdown', options: [
                            { value: 'card', label: t(this.hass, 'view_card') },
                            { value: 'tile', label: t(this.hass, 'view_tile') },
                            { value: 'today', label: t(this.hass, 'daily_today') },
                            { value: 'week', label: t(this.hass, 'view_week') },
                        ] } }}
                        .label=${t(this.hass, 'config_view')}
                        .value=${['tile', 'today', 'week'].includes(this._config.view) ? this._config.view : 'card'}
                        @value-changed=${(ev) => this._viewChanged(ev.detail.value)}
                    ></ha-selector>
                </div>

                ${this._filesHeads() || this._usesOrder() ? html`
                <div class="field">
                    <ha-selector
                        .hass=${this.hass}
                        .selector=${{ entity: { filter: { domain: 'person' } } }}
                        .required=${false}
                        .value=${this._config.person || ''}
                        .label=${t(this.hass, 'config_person')}
                        @value-changed=${(ev) => this._valueChanged('person', ev.detail.value || '')}
                    ></ha-selector>
                    <div class="sector-mode-hint">${t(this.hass, this._filesHeads() ? 'config_person_hint' : 'config_person_hint_order')}</div>
                </div>` : ''}
                ${this._usesOrder() ? this._renderRule() : ''}

                <div class="group-label">${t(this.hass, 'group_header')}</div>
                <div class="field row">
                    <ha-switch
                        .checked=${this._config.show_header !== false}
                        @change=${(ev) => this._valueChanged('show_header', ev.target.checked ? '' : false)}
                    ></ha-switch>
                    <span>${t(this.hass, 'config_show_header')}</span>
                </div>

                ${this._config.show_header !== false ? html`
                <div class="field">
                    <ha-input
                        .label=${t(this.hass, 'config_title')}
                        .value=${this._config.title || ''}
                        @input=${(ev) => this._valueChanged('title', ev.target.value)}
                    ></ha-input>
                </div>

                <div class="field row">
                    <ha-switch
                        .checked=${this._config.show_subtitle !== false}
                        @change=${(ev) => this._valueChanged('show_subtitle', ev.target.checked)}
                    ></ha-switch>
                    <span>${t(this.hass, 'config_subtitle')}</span>
                </div>

                <div class="field">
                    <div class="section-label">
                        <span>${t(this.hass, 'config_accent_color')}</span>
                        ${this._config.accent_color ? html`
                            <button class="reset-btn" @click=${() => this._valueChanged('accent_color', '')}>Reset</button>
                        ` : ''}
                    </div>
                    <div class="color-grid">
                        ${ACCENT_COLORS.map(c => html`
                            <button class="color-swatch ${this._config.accent_color === c.color ? 'selected' : ''}"
                                    style="background: ${c.color}"
                                    title="${c.name}"
                                    @click=${() => this._valueChanged('accent_color', c.color)}>
                            </button>
                        `)}
                    </div>
                    ${this._ringColor() ? html`
                        <div class="sector-mode-hint ring-hint">
                            ${t(this.hass, 'config_accent_color_ring')}
                            <span class="ring-swatch" style="background: ${this._ringColor()}"></span>
                            ${this._ringColor()}
                        </div>
                    ` : ''}
                </div>

                ${this._config.accent_color || this._ringColor() ? html`
                <div class="field">
                    <ha-selector
                        .hass=${this.hass}
                        .selector=${{ select: { mode: 'dropdown', options: [
                            { value: 'header', label: t(this.hass, 'accent_style_header') },
                            { value: 'icon', label: t(this.hass, 'accent_style_icon') },
                        ] } }}
                        .label=${t(this.hass, 'config_accent_style')}
                        .value=${this._config.accent_style === 'icon' ? 'icon' : 'header'}
                        @value-changed=${(ev) => this._valueChanged('accent_style', ev.detail.value === 'icon' ? 'icon' : '')}
                    ></ha-selector>
                </div>` : ''}` : ''}

                <div class="group-label">${t(this.hass, 'group_teeth')}</div>
                <div class="field">
                    <ha-selector
                        .hass=${this.hass}
                        .selector=${{ number: { min: 0.8, max: 2, step: 0.1, mode: 'slider' } }}
                        .label=${t(this.hass, 'config_scale')}
                        .value=${Number(this._config.scale) || 1}
                        @value-changed=${(ev) => this._scaleChanged(ev.detail.value)}
                    ></ha-selector>
                </div>
                ${full ? html`
                <div class="field">
                    <ha-selector
                        .hass=${this.hass}
                        .selector=${{ select: { mode: 'dropdown', options: [
                            { value: 'slim', label: t(this.hass, 'progress_size_slim') },
                            { value: 'bold', label: t(this.hass, 'progress_size_bold') },
                            { value: 'xl', label: t(this.hass, 'progress_size_xl') },
                        ] } }}
                        .label=${t(this.hass, 'config_progress_size')}
                        .value=${this._config.progress_size || 'slim'}
                        @value-changed=${(ev) => this._progressSizeChanged(ev.detail.value)}
                    ></ha-selector>
                </div>
                <div class="field">
                    <ha-selector
                        .hass=${this.hass}
                        .selector=${{ select: { mode: 'dropdown', options: [
                            { value: 'teeth', label: t(this.hass, 'tooth_style_teeth') },
                            { value: 'none', label: t(this.hass, 'tooth_style_none') },
                        ] } }}
                        .label=${t(this.hass, 'config_tooth_style')}
                        .value=${this._config.tooth_style === 'none' ? 'none' : 'teeth'}
                        @value-changed=${(ev) => this._valueChanged('tooth_style', ev.detail.value === 'none' ? 'none' : '')}
                    ></ha-selector>
                </div>

                ${this._config.tooth_style !== 'none' ? this._colorRow() : ''}` : ''}

                ${full && this._config.device_id && this._config.tooth_style !== 'none' ? html`
                    <div class="group-label">${t(this.hass, 'group_sectors')}</div>
                    <div class="field">
                        <ha-selector
                            .hass=${this.hass}
                            .selector=${{ select: { mode: 'dropdown', options: [
                                { value: '4', label: '4' },
                                { value: '6', label: '6' },
                            ] } }}
                            .label=${t(this.hass, 'config_num_sectors')}
                            .value=${String(numSectors)}
                            @value-changed=${(ev) => this._numSectorsChanged(ev.detail.value)}
                        ></ha-selector>
                    </div>

                    <div class="section-label">
                        <span>${t(this.hass, 'config_sector_order')}</span>
                        ${isCustom ? html`
                            <button class="reset-btn" @click=${this._resetOrder}>Reset</button>
                        ` : ''}
                    </div>
                    <div class="sector-mode-hint">
                        ${this._hasSectorEntity()
                            ? t(this.hass, 'config_sector_mode_device')
                            : t(this.hass, 'config_sector_mode_time')}
                    </div>
                    <div class="sector-revisit-hint">
                        ${t(this.hass, 'config_sector_revisit_hint')}
                    </div>
                    <div class="sector-list" @dragend=${this._dragEnd}>
                        ${order.map((zone, i) => html`
                            <div class="sector-item ${this._dragIndex === i ? 'dragging' : ''} ${this._overIndex === i && this._dragIndex !== i ? 'over' : ''}"
                                 draggable="true"
                                 @dragstart=${(ev) => this._dragStart(ev, i)}
                                 @dragover=${(ev) => this._dragOver(ev, i)}
                                 @drop=${(ev) => this._drop(ev, i)}>
                                <span class="grip">☰</span>
                                <span class="sector-num">${i + 1}</span>
                                <span class="sector-label">${t(this.hass, 'zone_' + zone)}</span>
                                <span class="move-buttons">
                                    <button class="move-btn" ?disabled=${i === 0}
                                            @click=${(ev) => { ev.stopPropagation(); this._moveItem(i, -1); }}>▲</button>
                                    <button class="move-btn" ?disabled=${i === order.length - 1}
                                            @click=${(ev) => { ev.stopPropagation(); this._moveItem(i, 1); }}>▼</button>
                                </span>
                            </div>
                        `)}
                    </div>

                ` : ''}

                ${full && this._config.device_id ? this._renderLayoutSection() : ''}

                ${full && this._config.device_id ? this._renderValueDisplaySection() : ''}

                <div class="group-label">${t(this.hass, 'group_recap')}</div>
                <div class="field row">
                    <ha-switch
                        .checked=${this._recapEnabled()}
                        @change=${(ev) => this._recapEnabledChanged(ev.target.checked)}
                    ></ha-switch>
                    <span>${t(this.hass, 'config_show_recap')}</span>
                </div>
                ${this._recapEnabled() ? html`
                    ${this._hasVerdictSource() ? html`
                        <div class="field row indented">
                            <ha-switch
                                .checked=${this._config.show_verdict !== false}
                                @change=${(ev) => this._valueChanged('show_verdict', ev.target.checked ? '' : false)}
                            ></ha-switch>
                            <span>${t(this.hass, 'config_show_verdict')}</span>
                        </div>
                    ` : ''}
                    ${this._hasSessionRecord() ? html`
                        <div class="field row indented">
                            <ha-switch
                                .checked=${this._config.device_recap !== false}
                                @change=${(ev) => this._valueChanged('device_recap', ev.target.checked ? '' : false)}
                            ></ha-switch>
                            <span>${t(this.hass, 'config_device_recap')}</span>
                        </div>
                    ` : ''}
                    ${this._canRebuildFromHistory() ? html`
                        <div class="field row indented">
                            <ha-switch
                                .checked=${this._config.history_recap !== false}
                                @change=${(ev) => this._valueChanged('history_recap', ev.target.checked ? '' : false)}
                            ></ha-switch>
                            <span>${t(this.hass, 'config_history_recap')}</span>
                        </div>
                    ` : ''}
                    ${!full ? '' : this._idleViewValue() === 'teeth' || this._config.tooth_style === 'none' ? html`
                    <div class="field indented">
                        <ha-selector
                            .hass=${this.hass}
                            .selector=${{ select: { mode: 'dropdown', options: [
                                { value: '0.25', label: '15 min' },
                                { value: '0.5', label: '30 min' },
                                { value: '1', label: '1 h' },
                                { value: '4', label: '4 h' },
                                { value: '8', label: '8 h' },
                                { value: '12', label: '12 h' },
                                { value: '24', label: '24 h' },
                                { value: '0', label: t(this.hass, 'hold_until_next_session') },
                            ] } }}
                            .label=${t(this.hass, 'config_hold_duration')}
                            .value=${this._holdValue()}
                            @value-changed=${(ev) => this._holdChanged(ev.detail.value)}
                        ></ha-selector>
                    </div>` : html`
                    <div class="field indented">
                        <ha-selector
                            .hass=${this.hass}
                            .selector=${{ select: { mode: 'dropdown', options: [
                                { value: '20', label: t(this.hass, 'summary_like_handle') },
                                { value: '60', label: '1 min' },
                                { value: '300', label: '5 min' },
                                { value: '1800', label: '30 min' },
                            ] } }}
                            .label=${t(this.hass, 'config_summary_duration')}
                            .value=${this._summaryValue()}
                            @value-changed=${(ev) => this._summaryChanged(ev.detail.value)}
                        ></ha-selector>
                    </div>`}
                ` : ''}

                <div class="field row">
                    <ha-switch
                        .checked=${this._config.merge_touch_ups !== false}
                        @change=${(ev) => this._valueChanged('merge_touch_ups', ev.target.checked ? '' : false)}
                    ></ha-switch>
                    <span>${t(this.hass, 'config_merge_touch_ups')}</span>
                </div>

                <div class="field row">
                    <ha-switch
                        .checked=${this._config.show_legend !== false}
                        @change=${(ev) => this._valueChanged('show_legend', ev.target.checked ? '' : false)}
                    ></ha-switch>
                    <span>${t(this.hass, 'config_show_legend')}</span>
                </div>

                ${full && this._config.tooth_style !== 'none' ? html`
                    <div class="field">
                        <ha-selector
                            .hass=${this.hass}
                            .selector=${{ select: { mode: 'dropdown', options: [
                                { value: 'teeth', label: t(this.hass, 'config_idle_view_teeth') },
                                { value: 'today', label: t(this.hass, 'config_idle_view_today') },
                                { value: 'week', label: t(this.hass, 'config_idle_view_week') },
                            ] } }}
                            .label=${t(this.hass, 'config_idle_view')}
                            .value=${this._idleViewValue()}
                            @value-changed=${(ev) => this._idleViewChanged(ev.detail.value)}
                        ></ha-selector>
                    </div>
                ` : ''}

                ${this._renderDailySessions()}

                ${full && this._reportsCharging() ? html`
                    <div class="group-label">${t(this.hass, 'group_charging')}</div>
                    <div class="field row">
                        <ha-switch
                            .checked=${this._config.show_charging !== false}
                            @change=${(ev) => this._valueChanged('show_charging', ev.target.checked ? '' : false)}
                        ></ha-switch>
                        <span>${t(this.hass, 'config_show_charging')}</span>
                    </div>
                    ${this._config.show_charging !== false ? html`
                        <div class="field indented">
                            <ha-selector
                                .hass=${this.hass}
                                .selector=${{ number: { min: 10, max: 100, step: 5, mode: 'slider', unit_of_measurement: '%' } }}
                                .label=${t(this.hass, 'config_charging_until')}
                                .value=${chargingUntil(this._config)}
                                @value-changed=${(ev) => this._chargingUntilChanged(ev.detail.value)}
                            ></ha-selector>
                        </div>
                    ` : ''}
                ` : ''}

                <button class="reset-all-btn" ?disabled=${!this._hasCustomOptions}
                        @click=${this._resetAll}>
                    ${t(this.hass, 'config_reset_all')}
                </button>

                <div class="build-info">
                    Toothbrush Card v${CARD_VERSION} · Build ${BUILD_DATE}
                </div>
            </div>
        `;
    }

    static get styles() {
        return css`
            .editor {
                padding: 16px;
            }
            .field {
                margin-bottom: 16px;
            }
            .field.row {
                display: flex;
                align-items: center;
                gap: 12px;
            }
            /* Settings that only mean anything while the summary is shown,
               set in from the switch that governs them. */
            .field.indented {
                margin-left: 24px;
            }
            ha-input {
                display: block;
                width: 100%;
            }
            .section-label {
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-weight: 500;
                font-size: 14px;
                margin: 20px 0 8px;
                color: var(--primary-text-color);
            }
            .group-label {
                display: flex;
                align-items: center;
                justify-content: space-between;
                font-size: 11px;
                font-weight: 700;
                letter-spacing: 0.08em;
                text-transform: uppercase;
                color: var(--secondary-text-color, #888);
                border-top: 1px solid var(--divider-color, #e5e7eb);
                padding-top: 14px;
                margin: 24px 0 12px;
            }
            .group-label:first-child {
                border-top: none;
                padding-top: 0;
                margin-top: 0;
            }
            .reset-btn {
                background: none;
                border: 1px solid var(--divider-color, #e0e0e0);
                border-radius: 6px;
                padding: 4px 10px;
                font-size: 12px;
                cursor: pointer;
                color: var(--primary-text-color);
            }
            .reset-btn:hover:not([disabled]) {
                background: var(--secondary-background-color, #f5f5f5);
            }
            .reset-btn[disabled] {
                opacity: 0.4;
                cursor: default;
            }
            .reset-all-btn {
                display: block;
                width: 100%;
                margin-top: 24px;
                padding: 8px 12px;
                background: none;
                border: 1px solid var(--divider-color, #e0e0e0);
                border-radius: 8px;
                font-size: 13px;
                cursor: pointer;
                color: var(--error-color, #db4437);
            }
            .reset-all-btn:hover:not([disabled]) {
                border-color: var(--error-color, #db4437);
                background: var(--secondary-background-color, #f5f5f5);
            }
            .reset-all-btn[disabled] {
                opacity: 0.4;
                cursor: default;
            }
            .build-info {
                margin-top: 16px;
                text-align: center;
                font-size: 11px;
                color: var(--secondary-text-color, #727272);
                opacity: 0.8;
            }
            .sector-mode-hint {
                font-size: 12px;
                color: var(--secondary-text-color, #888);
                font-style: italic;
                margin-bottom: 8px;
            }
            /* The hint sits under the swatch grid and needs room from it. */
            .ring-hint {
                margin-top: 10px;
            }
            /* Shows the colour the hint names, beside the value itself. */
            .ring-swatch {
                display: inline-block;
                width: 10px;
                height: 10px;
                border-radius: 50%;
                border: 1px solid var(--divider-color, #e0e0e0);
                vertical-align: baseline;
            }
            .rule-box {
                border: 1px solid var(--divider-color, #e0e0e0);
                border-radius: 12px;
                padding: 14px;
                display: grid;
                grid-template-columns: minmax(0, 1fr);
                gap: 10px;
            }
            .rule-box.unsaved { border-color: var(--warning-color, #ffa600); }
            .rule-warn {
                padding: 8px 10px;
                border-left: 3px solid var(--warning-color, #ffa600);
                font-size: 13px;
                color: var(--primary-text-color);
            }
            .rule-unclear { margin: 0; padding: 0; list-style: none; font-size: 12px; color: var(--secondary-text-color, #888); }
            .rule-title, .rule-ask {
                font-size: 14px;
                font-weight: 500;
                color: var(--primary-text-color);
            }
            .rule-note {
                font-size: 12px;
                color: var(--secondary-text-color, #888);
            }
            .rule-row, .rule-chips, .rule-end {
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                gap: 8px;
            }
            .rule-no {
                flex: none;
                width: 22px;
                height: 22px;
                border-radius: 50%;
                font-size: 12px;
                font-weight: 700;
                line-height: 22px;
                text-align: center;
                background: var(--primary-color, #03a9f4);
                color: var(--text-primary-color, #fff);
            }
            .rule-who {
                flex: 1;
                min-width: 0;
                font-size: 14px;
                color: var(--primary-text-color);
            }
            .rule-who span {
                font-size: 13px;
                color: var(--secondary-text-color, #888);
            }
            .rule-head {
                display: flex;
                flex-wrap: wrap;
                align-items: baseline;
                gap: 2px 8px;
                padding: 0;
                border: 0;
                background: none;
                font: inherit;
                text-align: left;
                cursor: pointer;
                color: var(--primary-text-color);
            }
            .rule-fold { margin-left: auto; }
            .rule-modes {
                display: flex;
                border: 1px solid var(--divider-color, #e0e0e0);
                border-radius: 20px;
                overflow: hidden;
            }
            .rule-mode {
                flex: 1;
                min-height: 40px;
                border: 0;
                background: none;
                font: inherit;
                font-size: 14px;
                cursor: pointer;
                color: var(--primary-text-color);
            }
            .rule-mode.on {
                background: var(--primary-color, #03a9f4);
                color: var(--text-primary-color, #fff);
            }
            .rule-mode[disabled] { cursor: default; }
            .rule-times {
                display: grid;
                gap: 8px;
                padding-left: 30px;
                font-size: 13px;
                color: var(--secondary-text-color, #888);
            }
            /* The word above its two fields where they do not fit beside it. */
            .rule-time { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 12px; }
            .rule-part { flex: 0 0 70px; }
            .rule-span { flex: 1 1 200px; min-width: 0; max-width: 260px; display: flex; align-items: center; gap: 6px; }
            .rule-times input {
                box-sizing: border-box;
                flex: 1 1 0;
                min-width: 0;
                height: 36px;
                padding: 0 6px;
                border: 0;
                border-bottom: 1px solid var(--secondary-text-color, #888);
                border-radius: 4px 4px 0 0;
                background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
                color: var(--primary-text-color);
                color-scheme: inherit;
                font: inherit;
                font-size: 14px;
            }
            .rule-times input.bad { border-bottom: 2px solid var(--error-color, #dc2626); }
            .rule-fewer summary { font-size: 14px; cursor: pointer; color: var(--primary-text-color); }
            .rule-fewer .rule-ask { margin: 10px 0 6px; font-weight: 400; }
            .rule-preview { display: grid; gap: 4px; }
            .rule-bar {
                position: relative;
                height: 34px;
                border-radius: 6px;
                overflow: hidden;
                background: var(--secondary-background-color, rgba(127, 127, 127, 0.12));
            }
            .rule-band { position: absolute; top: 0; bottom: 0; opacity: 0.25; }
            .rule-dot {
                position: absolute;
                box-sizing: border-box;
                width: 10px;
                height: 10px;
                margin-left: -5px;
                border-radius: 50%;
                border: 1.5px solid var(--card-background-color, #fff);
            }
            .rule-dot.open, .rule-key.open { border: 2px solid var(--primary-text-color, #212121); background: var(--card-background-color, #fff); }
            .rule-axis { display: flex; justify-content: space-between; font-size: 11px; color: var(--secondary-text-color, #888); }
            .rule-sums { display: flex; flex-wrap: wrap; gap: 4px 14px; font-size: 13px; color: var(--primary-text-color); }
            .rule-key { display: inline-block; box-sizing: border-box; width: 10px; height: 10px; margin-right: 5px; border-radius: 50%; }
            .rule-end {
                justify-content: flex-end;
            }
            .rule-btn {
                background: none;
                border: 1px solid var(--divider-color, #e0e0e0);
                border-radius: 16px;
                padding: 6px 12px;
                font: inherit;
                font-size: 13px;
                cursor: pointer;
                color: var(--primary-text-color);
            }
            .rule-btn.on, .rule-btn.save:not([disabled]) {
                background: var(--primary-color, #03a9f4);
                border-color: transparent;
                color: var(--text-primary-color, #fff);
            }
            .rule-btn[disabled] {
                cursor: default;
            }
            .rule-btn[disabled]:not(.on) {
                opacity: 0.4;
            }
            .corner-map {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 12px 8px;
                margin-bottom: 12px;
                padding: 8px;
                border: 1px solid var(--divider-color);
                border-radius: var(--ha-card-border-radius, 12px);
            }
            .corner-map .field { margin: 0; min-width: 0; }
            .corner-middle {
                grid-column: 1 / -1;
                justify-self: center;
                width: 96px;
                fill: none;
                stroke: var(--divider-color);
            }
            .sub-label {
                font-size: 13px;
                font-weight: 500;
                color: var(--secondary-text-color, #888);
                margin: 12px 0 6px;
            }
            .sector-revisit-hint {
                font-size: 11px;
                color: var(--secondary-text-color, #888);
                margin-bottom: 8px;
                line-height: 1.4;
            }
            .sector-list {
                display: flex;
                flex-direction: column;
                gap: 4px;
            }
            .sector-item {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 8px 12px;
                background: var(--card-background-color, #fff);
                border: 1px solid var(--divider-color, #e0e0e0);
                border-radius: 8px;
                cursor: grab;
                user-select: none;
                transition: opacity 0.15s, border-color 0.15s;
            }
            .sector-item:active {
                cursor: grabbing;
            }
            .sector-item.dragging {
                opacity: 0.3;
            }
            .sector-item.over {
                border-color: var(--primary-color, #03a9f4);
                border-style: dashed;
            }
            .grip {
                color: var(--disabled-text-color, #bdbdbd);
                font-size: 14px;
                line-height: 1;
            }
            .sector-num {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                width: 22px;
                height: 22px;
                border-radius: 50%;
                background: var(--primary-color, #03a9f4);
                color: #fff;
                font-size: 12px;
                font-weight: 600;
                flex-shrink: 0;
            }
            .sector-label {
                font-size: 14px;
                color: var(--primary-text-color);
                flex: 1;
            }
            .move-buttons {
                display: flex;
                gap: 4px;
                margin-left: auto;
            }
            .move-btn {
                background: none;
                border: 1px solid var(--divider-color, #e0e0e0);
                border-radius: 4px;
                width: 28px;
                height: 24px;
                cursor: pointer;
                color: var(--primary-text-color);
                font-size: 10px;
                padding: 0;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .move-btn:hover:not([disabled]) {
                background: var(--secondary-background-color, #f5f5f5);
            }
            .move-btn[disabled] {
                opacity: 0.25;
                cursor: default;
            }
            .color-field {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            .color-row {
                display: flex;
                gap: 16px;
            }
            .color-item {
                flex: 1;
                display: flex;
                flex-direction: column;
                align-items: center;
                gap: 4px;
            }
            .color-item .color-input {
                width: 100%;
            }
            .color-item-lbl {
                font-size: 11px;
                color: var(--secondary-text-color);
            }
            .color-input {
                width: 40px;
                height: 36px;
                padding: 0;
                border: 1px solid var(--divider-color, #e0e0e0);
                border-radius: 8px;
                background: none;
                cursor: pointer;
                flex-shrink: 0;
            }
            .color-field ha-input {
                flex: 1;
            }
            .color-grid {
                display: flex;
                flex-wrap: wrap;
                gap: 8px;
            }
            .color-swatch {
                width: 32px;
                height: 32px;
                border-radius: 50%;
                border: 2px solid var(--divider-color, #e0e0e0);
                cursor: pointer;
                padding: 0;
                transition: transform 0.15s, border-color 0.15s;
                box-sizing: border-box;
            }
            .color-swatch:hover {
                transform: scale(1.15);
            }
            .color-swatch.selected {
                border-color: var(--primary-text-color, #333);
                border-width: 3px;
                box-shadow: 0 0 0 2px var(--card-background-color, #fff),
                            0 0 0 4px var(--primary-text-color, #333);
            }
        `;
    }
}
