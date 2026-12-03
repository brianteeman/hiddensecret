/**
 * @copyright   (C) 2026 Brian Teeman. All rights reserved.
 * @license     GNU General Public License version 2 or later; see LICENSE.txt
 */
const options = Joomla.getOptions('plg_system_hiddensecrets');

if (options) {

    if (options.debug) {
        console.debug('HiddenSecrets init', options);
    }

    /**
     * Display the hidden secrets modal.
     */
    const showModal = () => {
        const modalEl = document.getElementById('plg-system-hiddensecrets-modal');

        if (!modalEl) {
            return;
        }

        const modal = bootstrap.Modal.getOrCreateInstance(modalEl, {
            backdrop: options.backdrop,
            keyboard: options.keyboard,
            focus: options.focus
        });

        modal.show();
    };

    let selectorIsValid = true;

    try {
        document.querySelector(options.selector);
    } catch (error) {
        selectorIsValid = false;

        if (options.debug) {
            console.warn('HiddenSecrets: Invalid CSS selector', options.selector, error);
        }
    }

    if (selectorIsValid) {
        document.addEventListener('contextmenu', (event) => {

            if (!(event.target instanceof Element)) {
                return;
            }

            const trigger = event.target.closest(options.selector);

            if (!trigger) {
                return;
            }

            if (options.suppress) {
                event.preventDefault();
            }

            showModal();
        });
    }

    /**
     * --------------------------------------------------------
     * Konami Code trigger
     * ↑ ↑ ↓ ↓ ← → ← → B A
     * --------------------------------------------------------
     */
    if (options.konami) {
        const sequence = [
            'ArrowUp',
            'ArrowUp',
            'ArrowDown',
            'ArrowDown',
            'ArrowLeft',
            'ArrowRight',
            'ArrowLeft',
            'ArrowRight',
            'b',
            'a'
        ];

        let position = 0;

        document.addEventListener('keydown', (event) => {
            const key = event.key.length === 1
                ? event.key.toLowerCase()
                : event.key;

            if (key === sequence[position]) {
                position++;

                if (position === sequence.length) {
                    position = 0;
                    showModal();
                }

                return;
            }

            // Allow an immediate restart if the current key is the first key
            position = key === sequence[0] ? 1 : 0;
        });
    }

}
