import html from '../winter/index.html?raw'
import css from '../winter/style.css?raw'
import rules from '../winter/rules.js?raw'
import game from '../winter/game.js?raw'
import license from '../winter/art/font-license.txt?raw'

const assets=import.meta.glob('../winter/art/*.{webp,png,woff}',{eager:true,query:'?url',import:'default'})
function asset(name){
  const url=assets['../winter/art/'+name]
  if(!url) throw Error('缺少冬修素材 '+name)
  return new URL(url,document.baseURI).href
}

export function restoreWinter(saved,autumn){
  if(!autumn.confirmed)return null
  if(saved?.schema===2 && saved.reservoir===autumn.storedWater &&
     saved.quota===autumn.repairSlots && Array.isArray(saved.repairs) &&
     saved.repairs.length<=saved.quota && new Set(saved.repairs).size===saved.repairs.length &&
     saved.repairs.every(id=>['dam','canal','pipe'].includes(id)))return saved
  // Earlier builds only tracked a list of selected projects.
  const names={pond:'dam',channel:'canal',pipes:'pipe'}
  if(!Array.isArray(saved?.selection))return null
  const selected=saved.selection.map(id=>names[id]).filter(Boolean)
  if(selected.length>autumn.repairSlots||new Set(selected).size!==selected.length)return null
  return {legacy:selected,confirmed:saved.confirmed===true}
}

export function mountWinter(host,state,save,enterScene){
  const frame=document.createElement('iframe')
  frame.title='第二幕 · 冬修之议'
  frame.allowFullscreen=true
  frame.campaign={
    asset,
    reservoir:state.autumn.storedWater,
    resume:structuredClone(state.winter),
    back:()=>enterScene('autumnSettlement'),
    sync(progress){
      if(!frame.isConnected||state.currentScene!=='winter')return
      state.winter=structuredClone(progress)
      state.lawBook.unlockedChapters=[1,2,3].slice(0,progress.chapter)
      save()
    },
    complete(record){
      if(frame.isConnected)window.dispatchEvent(new CustomEvent('mangzhong:winter-complete',{detail:structuredClone(record)}))
    }
  }
  const styles=css.replace(/url\(art\/([\w.-]+)\)/g,(_,name)=>'url("'+asset(name)+'")')
  frame.srcdoc=html.replace(/<link rel="preload".*?>/,'')
    .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+styles+'</style>')
    .replace('<script src="rules.js"></script>',()=>'<script>'+rules+'</script>')
    .replace('<script src="game.js"></script>',()=>'<script>'+game+'</script><!--'+license+'-->')
  host.hidden=false
  host.replaceChildren(frame)
}
