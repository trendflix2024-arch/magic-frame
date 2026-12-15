import { ideas } from './ideas';
import s from './market.module.css';

export const featured = [0,64,54,55,6,60,12,18,36,42,13,9,58,19,48,61,41];
export const events:Record<number,number>={42:0,13:1,9:2,58:3};
export function Print({id}:{id:number}){
    const {image,line}=ideas[id];
    if(image===4)return <span className={s.sunflower}/>;
    if(id===19)return <span className={s.verse}><b>†</b>항상 기뻐하라<small>데살로니가전서 5:16</small></span>;
    if(id===48)return <span className={s.dawn}>하루에<br/>한 걸음씩</span>;
    if(id===61)return <span className={s.letter}>너에게<br/><br/>늘 내 편이 되어줘서<br/>고마워.<br/>이번엔 내가 네 곁에<br/>있을게.<br/><br/>언제나 네 편이</span>;
    const slot=events[id]??(image!==undefined&&image>4?image-5:image??0);
    const sheet=id in events?'events':image!==undefined&&image>4?'gifts':'scenes';
    return <><span className={s.photo} style={{backgroundImage:'url(/frame-'+sheet+'.png)',backgroundPosition:['0 0','100% 0','0 100%','100% 100%'][slot]}}/>
        {id===64?<span className={s.memory}>보리야,<br/>함께 걸어줘서 고마워.</span>:![0,41,54].includes(id)&&<span className={s.vow}>{line}</span>}</>;
}
