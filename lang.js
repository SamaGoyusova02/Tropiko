let translate = {}
async function LoadTranslate() {
    const response = await fetch('data.json')
    translate = await response.json()
    const dil = localStorage.getItem(('lang') || 'az')
    ChangeLang(dil)
}

function ChangeLang(lang){
    const elements = document.querySelectorAll('[data-key]')
    elements.forEach(item => {
        const key = item.getAttribute('data-key')

        if(translate[lang] && translate[lang][key]){
             item.textContent = translate[lang][key]
        }
    })

    localStorage.setItem('lang' , lang)
    document.documentElement.lang = lang
}
LoadTranslate()