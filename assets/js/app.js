


// ====SELECTOR====
const preloader = document.querySelector('.preloader')
const popup = document.querySelector('.popup')
const appPartsImgs = document.querySelectorAll('.app-preview-part img');
const appContentTab = document.querySelectorAll('.app-content-tab')
const appPageTitleWrap = document.querySelector('.app-page-title')
const appContactPreview = document.querySelector('.app-contact-preview-img')
const imgData = document.querySelector('.img-data')
const appInfoData = document.querySelectorAll('.app-info-data')
const appPages = document.querySelectorAll('.app-page')
const appTitles = document.querySelectorAll('.app-title-text h2')
const appContentBnt = document.querySelectorAll('.app-content-btn')
let backBtns = document.querySelectorAll('.back-btn')
let pageCounter = 0;
let c;


appContentBnt.forEach(wrap => {
    let appSwitchBtn = wrap.querySelectorAll('button')
    appSwitchBtn.forEach((btn, index) => {
        btn.addEventListener('click', ()=>{
            for (let i = 0; i < appContentTab.length; i++) {
                appContentTab[i].classList.remove('active')
            }
            appContentTab[index].classList.add('active')
        })
    });
});

appContentTab.forEach(tab => {
    let previewLoader = tab.querySelector('.app-preview-wrap .preview-loader')
    let appLists = tab.querySelectorAll('.app-list');
    let appListsCounter = tab.querySelectorAll('.app-list-count');
    let appParts = tab.querySelectorAll('.app-preview-part');
    let nextBtns = tab.querySelectorAll('.next-btn, .submit-btn')
    let appPreviewImgWrap = tab.querySelector('.app-preview-img-wrap')
    let combinePopupBtn = tab.querySelectorAll('.popup-combination')

    // ====ACTIONS====
    appLists.forEach(list => {
        let triggers = list.querySelectorAll('.app-list-trigger li');
        triggers.forEach(trigger => {
            trigger.addEventListener('click', ()=>{  
                findIndex(trigger, '.app-list-trigger');
                let triggerIndex = childIndex;
                findIndex(list, '.app-lists');
                let listIndex = childIndex;
                let targerImg = tab.querySelector(`.app-preview-part:nth-child(${listIndex + 1}) img:nth-child(${triggerIndex + 1})`);
                parentChildRemoveAllActive(trigger);            
                parentChildRemoveAllActive(targerImg);  
                trigger.classList.add('active');
                targerImg.classList.add('active');
                previewLoader.classList.remove('active')
                if (!targerImg.getAttribute('src') && targerImg.getAttribute('data-src')) {
                    previewLoader.classList.add('active')
                    let newImg = new Image;
                    newImg.src = targerImg.getAttribute('data-src')
                    newImg.addEventListener('load', ()=>{
                        targerImg.src = newImg.src;                    
                        previewLoader.classList.remove('active')
                    }) 
                    
                }

                combineLinkGenarat(combinePopupBtn)
            })
        });
    });

    // Active functions
    
    // add app list to onother place in responsive
    function placeChange() {
        const appListwrap = tab.querySelector('.app-lists');
        const appPreviewWrap = tab.querySelector('.app-preview-wrap')
        const appContent = tab.querySelector('.app-content')
        if (window.matchMedia("(max-width: 767px)").matches) {
            appPreviewWrap.append(appListwrap)
        }else{
            appContent.prepend(appListwrap)
        }
    }

    window.addEventListener('load', ()=>{
        placeChange()
    })
    window.addEventListener('resize', ()=>{
        placeChange()
    })
    collapseItem(appLists);
    addSerial(appListsCounter);
    addZIndex(appParts);
    nextBtnAction(nextBtns, appPages, appTitles, appPreviewImgWrap);
});

backBtnAction(backBtns, appPages, appTitles);

// other activities

// preloader
const loadingBar = preloader.querySelector('.loader-line-bar')
const webImg = document.querySelectorAll('img')
let imgCounter = 0;
let percentage;
webImg.forEach(img => {
    img.addEventListener('load', ()=>{
        imgCounter++;
        percentage = imgCounter / webImg.length * 100;
        loadingBar.style.width = percentage + '%';
    })
});
window.addEventListener('load', ()=>{
    preloader.classList.remove('active')
    preloader.querySelector('.loader-line').classList.remove('active')
    loadingBar.style.width = 100 + '%';
})

// popup
popup.addEventListener('click', ()=>{
    popup.classList.remove('active')
})


// ====FUNCTIONS STORE====

// collapse Item (accourdion)
function collapseItem(items) {
    items.forEach(item => {
        let title = item.querySelector('.app-list-title');
        let body = item.querySelector('.app-list-body');
        let itemParent = item.parentElement;

        window.addEventListener('load', ()=>{
            if (item.classList.contains('active')) {
                body.style.maxHeight = body.scrollHeight + 'px';
            };
        })
        title.addEventListener('click', ()=>{
            if (item.classList.contains('active')) {
                item.classList.remove('active');
                body.style.maxHeight = null;
            }else{
                for (let i = 0; i < itemParent.children.length; i++) {
                    let item = itemParent.children[i];
                    item.classList.remove('active');
                    item.querySelector('.app-list-body').style.maxHeight = null;
                }
                item.classList.add('active');
                body.style.maxHeight = body.scrollHeight + 'px';
            };
        });
    });
};

// Remove active from parent child, Add active to single child
function parentChildRemoveAllActive(item) {
    let parent = item.parentElement;
    let children = parent.children;
    for (let i = 0; i < children.length; i++) {
        children[i].classList.remove('active');
    }
}

// add Serial to counter list
function addSerial(items) {
    items.forEach((item, index) => {
        item.innerText = index + 1 + '.';
    });
}

// get parent and child index
function findIndex(child, parentClass) {
    let parent = child.closest(parentClass);
    childIndex = Array.from(parent.children).indexOf(child);
    return childIndex;
 }

//  add z-index inverse to app part 
function addZIndex(items) {
    items.forEach((item, index) => {
        item.style.zIndex = items.length - index
    });
}

// next btn action
function nextBtnAction(btns, pages, titles, wrap) {
    btns.forEach(btn => {
        btn.addEventListener('click', (e)=>{
            e.preventDefault()
            processNextPage(pages, titles)            
            finalPreviewTo(wrap, appContactPreview)
        })
    });
}
// back btn action
function backBtnAction(btns, pages, titles) {
    btns.forEach(btn => {
        btn.addEventListener('click', (e)=>{
            e.preventDefault()
            goingPrevPage(pages, titles)
        })
    });
}

// going to page 
function goingPage(pages, titles) {
    for (let i = 0; i < pages.length; i++) {
        pages[i].classList.remove('active')   
    }
    for (let i = 0; i < titles.length; i++) {
        titles[i].classList.remove('active')   
    }
    pages[pageCounter].classList.add('active')
    titles[pageCounter].classList.add('active')
}
// going Next Page
function goingNextPage(pages, titles) {    
    pageCounter++;
    goingPage(pages, titles)
}
// going Prev Page
function goingPrevPage(pages, titles) {    
    pageCounter--;
    goingPage(pages, titles)
}

// add final preview imgs to final wrap
function finalPreviewTo(preview, wrap) {
    wrap.innerHTML = '';
    wrap.append(preview.cloneNode(true))
}

// take screen shot of final wheel
function finalImg(pages, titles) {
    preloader.classList.add('active');
    window.scrollTo(0,0)
    appPartsImgs.forEach(img => {
       img.removeAttribute('data-html2canvas-ignore')
       if (!img.classList.contains('active') || !img.getAttribute('src')) {
            img.setAttribute('data-html2canvas-ignore', 'true')
       }
    });
    html2canvas(document.querySelector(".app-content-tab.active .capture"),
       {
          imageTimeout: '0',
          removeContainer: true
       }
    ).then(canvas => {       
        goingNextPage(pages, titles);   
        preloader.classList.remove('active');
        imgData.value = canvas.toDataURL('image/jpeg', 1);
    });
 }

// GET APP SELECTED PART DATA
function appSelectedData() {    
    let appLists = document.querySelectorAll('.app-content-tab.active .app-list-select')
    appLists.forEach((list, index) => {
        let triggers = list.querySelectorAll('.app-list-trigger li');
        triggers.forEach(trigger => {
            if (trigger.classList.contains('active')) {
                let name = trigger.querySelector('.app-list-name').innerText
                appInfoData[index].value = name;
            }
        });
    });
}


// go to next page
function processNextPage(pages, titles) {
    if (pageCounter === 0) {
        if (checkSelected()) {
            finalImg(pages, titles);
            appSelectedData();
        }else{
            popup.classList.add('active')
        }
    }else{
        goingNextPage(pages, titles);
        if (pageCounter === 2) {
            appPageTitleWrap.classList.remove('active')
        }
    }  
}
function checkSelected() {
    c = 0;
    let appLists = document.querySelectorAll('.app-content-tab.active .app-list-select')
    appLists.forEach(list => {
        let triggers = list.querySelectorAll('.app-list-trigger li');
        triggers.forEach(trigger => {
            if (trigger.classList.contains('active')) {
                c++
            }
        });
    });
    if (c == appLists.length) {
        return true
    }else{
        return false
    }
}


// combination modal show hide
const combinationWrap = document.querySelectorAll('.combinaiton-wrap')
combinationWrap.forEach(wrap => {
    let closers = wrap.querySelectorAll('.combinaiton-ovarlay, .combinaiton-close')
    closers.forEach(closer => {
        closer.addEventListener('click', ()=>{
            wrap.classList.toggle('active')
        })
    });
});

// combination link genarator
const combineFrame = document.querySelector('.combinaiton iframe')
const combinePreloader = document.querySelector('.combinaiton .preview-loader')
let combinePopupBtn = document.querySelectorAll('.popup-combination')

combinePopupBtn.forEach(btn => {
    btn.addEventListener('click', ()=>{
        combinePreloader.classList.add('active')

        let activeLists = []
        let previewLink = '';
        let linkColors = []

        let appLists = document.querySelectorAll('.app-content-tab.active .app-list-select')
        appLists.forEach(list => {
            let triggers = list.querySelectorAll('.app-list-trigger li');
            triggers.forEach(trigger => {
                if (trigger.classList.contains('active')) {
                    activeLists.push(trigger)
                }
            });
        });                                  

        activeLists.forEach(list => {
            let listName = list.querySelector('.app-list-name')
            linkColors.push(listName.textContent)
        });

        previewLink = `b-${linkColors[3]}_c-${linkColors[1]}_s-${linkColors[2]}_l-${linkColors[4]}`
        combineFrame.src = `./final-combination/${previewLink}/combination.html`;
        combineFrame.addEventListener('load', ()=>{
            combinePreloader.classList.remove('active')
        })
        
        combinationWrap.forEach(wrap => {
            wrap.classList.add('active')
        });

    })
});


function combineLinkGenarat(btns) {
    if (checkSelected()) {
        btns.forEach(btn => {
            btn.classList.add('active')
        });
    }
}