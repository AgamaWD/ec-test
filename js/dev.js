document.addEventListener('DOMContentLoaded', () => {
    selectsInit();
    rangesInit();
    fileFieldInit();
    burgerController();
    anchors();
})

function selectsInit() {
    const selects = document.querySelectorAll('[data-js="select"]');

    if(!selects.length) return

    selects.forEach(select => {
        const selectsEx = new Choices('[data-js="select"]', {
            searchEnabled: false,
            placeholderValue: select.dataset.placeholder,
            itemSelectText: ''
        });
    })
}

function rangesInit() {
    const ranges = document.querySelectorAll('[data-js="range"]');

    if(!ranges.length) return

    ranges.forEach(range => {
        const currentField = range.closest('[data-js="field"]')
        const input = currentField?.querySelector('[data-js="rangeInput"]')
        const view = currentField?.querySelector('[data-js="rangeView"]')

        noUiSlider.create(range, {
            start: 75,
            range: {
                'min': 0,
                'max': 100
            },
            step: 1
        });

        range.noUiSlider.on('update', function (values) {
            if(input) {
                input.value = Math.round(values[0]);
            }
            if(view) {
                view.innerHTML = Math.round(values[0]) + ' %';
            }
        });
    })
}

function fileFieldInit() {
    const fileFields = document.querySelectorAll('[data-js="fieldFile"]');

    if(fileFields.length < 1) return

    fileFields.forEach(fileField => {
        const field = fileField.closest('[data-js="field"]');
        const input = field?.querySelector('[data-js="fieldFileInput"]')
        const fileName = fileField.querySelector('[data-js="fieldFileName"]');
        const fieldPlaceholder = fileName?.innerHTML;
        const clearBtn = fileField.querySelector('[data-js="fieldFileClear"]')

        if(input) {
            input.addEventListener('change', () => {
                if(input.files.length > 0) {
                    field?.classList.add('field-file--full');
                    if(fileName) {
                        fileName.innerHTML = input.files[0].name;
                    }
                 } else {
                    field?.classList.remove('field-file--full')
                    if(fileName) {
                        fileName.innerHTML = fieldPlaceholder;
                    }
                }  
            })

            if(clearBtn) {
                clearBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
        
                    input.value = '';
                    field?.classList.remove('field-file--full')
                    if(fileName) {
                        fileName.innerHTML = fieldPlaceholder;
                    }
                })
            }
        }


    })
}

function burgerController() {
    const burgerOpenBtns = document.querySelectorAll('[data-js="burgerOpen"]')
    const burgerCloseBtns = document.querySelectorAll('[data-js="burgerClose"]')

    if(burgerOpenBtns.length) {
        burgerOpenBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                burgerOpen()
            })
        })
    }

    if(burgerCloseBtns.length) {
        burgerCloseBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                burgerClose()
            })
        })
    }

}

function burgerOpen() {
    document.querySelector('[data-js="burger"]')?.classList.add('active')
    document.querySelector('body')?.classList.add('no-scroll')
}

function burgerClose() {
    document.querySelector('[data-js="burger"]')?.classList.remove('active')
    document.querySelector('body')?.classList.remove('no-scroll')
}

function anchors() {
    const links = document.querySelectorAll('[href^="#"]')

    if(!links.length) return

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();

            const targetId = this.getAttribute('href').slice(1)
            const targetEl = document.getElementById(targetId);
            
            
            if(targetEl) {
                if(link.closest('.active[data-js="burger"]')) {
                    burgerClose();
                }
                
                const targetElPos = Math.ceil(targetEl.getBoundingClientRect().top + window.pageYOffset);
                
                window.scrollTo({
                    top: targetElPos,
                    behavior: 'smooth'
                })

            }



        })
    })
}