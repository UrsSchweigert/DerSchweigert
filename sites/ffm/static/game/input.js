// input.js — Input management for Arithmo Slayer
import { createAnglePad } from './campaign3/angle-pad.js';

export class InputManager {
  constructor(onAnswer, onCut = null) {
    this._onAnswer = onAnswer;
    // Angles: judges a drawn cut, returns {ok:false, reason} to ask for another try (see setPad).
    this._onCut = onCut;
    this._pad = null;
    this._enabled = false;
    this._mode = 'free-text';  // tracks whether MC shortcuts are active
    this._answerInput = document.getElementById('answer-input');
    this._strikeBtn = document.getElementById('strike-btn');
    this._mcContainer = document.getElementById('mc-buttons');
    this._mcButtons = [...this._mcContainer.querySelectorAll('.mc-btn')];
    
    this._answerInput.addEventListener('keydown', e => {
      if (e.key === 'Enter' && this._enabled) {
        this._submit(this._answerInput.value, this._answerInput);
      }
    });
    
    this._strikeBtn.addEventListener('click', () => {
      if (this._enabled) {
        this._submit(this._answerInput.value, this._strikeBtn);
      }
    });
    
    this._mcButtons.forEach(btn => this._bindMCButton(btn));

    // Where the last press landed, so answer feedback can erupt from the tap
    // instead of the middle of the screen. Keyboard submissions fall back to
    // the effect's own origin because a stale point is ignored.
    this._lastPress = null;
    if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
      document.addEventListener('pointerdown', e => {
        this._lastPress = { x: e.clientX, y: e.clientY, time: performance.now() };
      }, { capture: true, passive: true });
    }

    document.addEventListener('keydown', e => {
      if (!this._enabled || this._mode !== 'multiple-choice') return;
      if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || e.target?.isContentEditable
        || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target?.tagName || '')) return;
      if (!/^\d$/.test(e.key)) return;
      // Match by label value so pressing '4' submits the button showing '4', not the 4th button
      // (Campaign 2 buttons carry a data-value and stacked maths; they have no digit label to match.)
      const match = this._mcButtons.find(btn => btn.dataset.value === undefined && btn.textContent.trim() === e.key);
      if (match) this._submit(match.textContent.trim(), match);
    });
    this._syncDisabled();
  }

  _syncDisabled() {
    const typed = this._mode !== 'multiple-choice' && this._mode !== 'swipe';
    this._answerInput.disabled = !this._enabled || !typed;
    this._strikeBtn.disabled = !this._enabled || !typed;
    this._pad?.setActive(this._enabled && this._mode === 'swipe');
    for (const button of this._mcButtons) button.disabled = !this._enabled || this._mode !== 'multiple-choice';
    const focused = document.activeElement;
    if (focused?.disabled && (focused === this._answerInput || focused === this._strikeBtn
      || this._mcButtons.includes(focused))) focused.blur();
  }

  _bindMCButton(btn) {
    // Pointer ids that went down on this button. A release only counts as a tap
    // on the button when the press began there, so dragging off the playfield
    // and letting go over an answer never submits one.
    const pressed = new Set();
    let pointerHandled = false;
    const submit = () => {
      if (this._enabled && this._mode === 'multiple-choice') this._submit(btn.dataset.value ?? btn.textContent.trim(), btn);
    };
    btn.addEventListener('pointerdown', e => {
      pressed.add(e.pointerId);
      pointerHandled = false;
    });
    btn.addEventListener('pointercancel', e => { pressed.delete(e.pointerId); });
    btn.addEventListener('keydown', e => {
      if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault();
    });
    // A touch submits on the release itself, primary or not, instead of waiting
    // for the click the browser synthesizes afterwards: the answer is the same,
    // one gesture-recognition step earlier, and it no longer matters whether the
    // WebView decides to drop that click. Mouse, keyboard Enter/Space and
    // assistive activation keep the native click path.
    btn.addEventListener('pointerup', e => {
      if (!pressed.delete(e.pointerId)) return;
      if (e.pointerType && e.pointerType !== 'touch') return;
      pointerHandled = true;
      submit();
    });
    btn.addEventListener('click', e => {
      // The click that follows a touch release is the same tap that already
      // submitted. This matters even when the answer callback re-enables input
      // immediately, which is why the guard is not `_enabled`.
      if (pointerHandled && e.detail > 0) {
        pointerHandled = false;
        return;
      }
      submit();
    });
  }

  _freshPress() {
    const press = this._lastPress;
    if (!press) return null;
    if (typeof performance === 'undefined' || performance.now() - press.time > 1500) return null;
    return { x: press.x, y: press.y };
  }

  _elementRect(element) {
    if (!element || typeof element.getBoundingClientRect !== 'function') return null;
    const rect = element.getBoundingClientRect();
    if (!rect || !rect.width || !rect.height) return null;
    return rect;
  }

  // Keyboard Enter/Space and assistive activation produce a click with no
  // pointerdown, so fall back to the centre of the control that fired it.
  _elementCentre(element) {
    const rect = this._elementRect(element);
    return rect ? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 } : null;
  }

  _rectContains(rect, point) {
    return Boolean(rect && point
      && point.x >= rect.left && point.x <= rect.left + rect.width
      && point.y >= rect.top && point.y <= rect.top + rect.height);
  }

  // The press only describes this submission when it landed on the control that
  // fired it. A keyboard activation shortly after an unrelated tap would
  // otherwise inherit that tap and erupt from the wrong place on screen.
  _submit(value, source) {
    if (!value || value.trim() === '') return;
    this._enabled = false;
    this._syncDisabled();
    const press = this._freshPress();
    const rect = this._elementRect(source);
    const point = this._rectContains(rect, press)
      ? press
      : (this._elementCentre(source) || press);
    if (point) this._onAnswer(value.toString().trim(), point);
    else this._onAnswer(value.toString().trim());
  }

  enable(mode) {
    this._enabled = true;
    this._mode = mode;
    this._syncDisabled();
    const isMC = mode === 'multiple-choice';
    const isSwipe = mode === 'swipe';
    this._mcContainer.style.display = '';
    this._mcContainer.hidden = !isMC;
    const freeText = document.getElementById('free-text-zone');
    freeText.style.display = '';
    freeText.hidden = isMC || isSwipe;
    if (!isSwipe) this._pad?.hide();
    if (!isMC && !isSwipe) {
      this._answerInput.value = '';
      if (document.activeElement) document.activeElement.blur();
      this._answerInput.focus();
    }
  }

  /**
   * Angles: show the drawing circle for this question (call before enable('swipe')). The pad is
   * built on first use so levels that never draw never pay for it.
   * @param {{base:number, target:number, messages?:object, ariaLabel?:string}} question
   */
  setPad(question) {
    this._ensurePad().show(question);
  }

  /**
   * Angles, before the first fiend has loaded: show the empty pad, never the answer boxes.
   * Not live; the first question's enable('swipe') wakes it.
   */
  showIdlePad() {
    this._mcContainer.hidden = true;
    const freeText = document.getElementById('free-text-zone');
    if (freeText) freeText.hidden = true;
    this._ensurePad().show({ base: 0, target: NaN, label: '', ariaLabel: '' });
    this._pad.setActive(false);
  }

  _ensurePad() {
    if (!this._pad) {
      this._pad = createAnglePad({
        parent: this._mcContainer.parentNode,
        before: this._mcContainer,
        onStroke: (points, press) => {
          if (!this._enabled || this._mode !== 'swipe') return { ok: false, reason: 'busy' };
          const verdict = this._onCut ? this._onCut(points, press) : { ok: false, reason: 'busy' };
          if (verdict?.ok !== false) { this._enabled = false; this._syncDisabled(); }
          return verdict;
        },
      });
    }
    return this._pad;
  }

  disable() {
    this._enabled = false;
    this._syncDisabled();
    this._answerInput.value = '';
  }

  /**
   * @param {Array} options - the answers; the value a button submits.
   * @param {string[]} [html] - optional markup for each button (Campaign 2 stacked fractions,
   *   roots...). Built by campaign2/math-render.js from validated answer keys, never from
   *   free text. Such a button submits its option, not its text.
   */
  setMCOptions(options, html = null) {
    while (this._mcButtons.length > options.length) {
      this._mcButtons.pop().remove();
    }
    while (this._mcButtons.length < options.length) {
      const btn = document.createElement('button');
      btn.className = 'mc-btn';
      btn.type = 'button';
      btn.disabled = !this._enabled || this._mode !== 'multiple-choice';
      btn.setAttribute('touch-action', 'manipulation');
      this._bindMCButton(btn);
      this._mcContainer.appendChild(btn);
      this._mcButtons.push(btn);
    }
    this._mcContainer.dataset.optionCount = String(options.length);
    options.forEach((val, i) => {
      this._mcButtons[i].dataset.index = String(i);
      if (html) {
        this._mcButtons[i].dataset.value = String(val);
        this._mcButtons[i].innerHTML = html[i];
      } else {
        delete this._mcButtons[i].dataset.value;
        this._mcButtons[i].textContent = String(val);
      }
    });
    this._syncDisabled();
  }
}
