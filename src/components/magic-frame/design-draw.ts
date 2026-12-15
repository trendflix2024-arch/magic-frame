import type {DesignId} from '@/lib/design-options';

export type Crop = {x:number;y:number;zoom:number};
export function paint(canvas:HTMLCanvasElement, image:HTMLImageElement, style:DesignId,
    title:string, message:string, crop:Crop, sample:boolean) {
    const c=canvas.getContext('2d')!;
    const scale=canvas.width/1500;
    c.setTransform(scale,0,0,scale,0,0);
    const serif='"Gowun Batang",serif', pen='"Nanum Pen Script",cursive', sans='EditorShop,"Malgun Gothic",sans-serif';
    function fill(color:string,x=0,y=0,w=1500,h=2000){c.fillStyle=color;c.fillRect(x,y,w,h)}
    function rule(x:number,y:number,w:number,h:number,color:string){
        c.strokeStyle=color;c.lineWidth=4;c.strokeRect(x,y,w,h);
    }
    function photo(x:number,y:number,w:number,h:number,effect='none'){
        const iw=image.naturalWidth/(sample?2:1), ih=image.naturalHeight/(sample?2:1);
        const ratio=Math.max(w/iw,h/ih)*crop.zoom;
        const sw=Math.min(iw,w/ratio),sh=Math.min(ih,h/ratio);
        c.save();
        c.filter=effect;
        const slot=sample?({letter:3,film:1,cinema:3,memory:0,thanks:3,proposal:2,instant:1,grad:0,verse:2,cover:0})[style]:0;
        c.drawImage(image,iw*(slot%2)+(iw-sw)*crop.x,ih*Math.floor(slot/2)+(ih-sh)*crop.y,sw,sh,x,y,w,h);
        c.restore();
    }
    function shade(){
        const g=c.createLinearGradient(0,1000,0,2000);
        g.addColorStop(0,'rgba(15,12,12,0)');g.addColorStop(1,'rgba(15,12,12,.88)');
        c.fillStyle=g;c.fillRect(0,1000,1500,1000);
    }
    let fits=true;
    function text(value:string, center:number, height:number, max:number, color:string, font=serif, width=1300, left=false){
        if(!value.trim())return;
        let rows:string[]=[], size=max;
        for(;size>=36;size-=2){
            c.font=(font===pen?'400 ':'700 ')+size+'px '+font;
            rows=[];
            for(const line of value.split('\n')){
                let row='';
                for(const ch of Array.from(line)){
                    if(row && c.measureText(row+ch).width>width){rows.push(row);row=''}
                    row+=ch;
                }
                rows.push(row);
            }
            if(rows.length*size*1.32<=height)break;
        }
        if(size<36){fits=false;return}
        c.fillStyle=color;c.textAlign=left?'left':'center';c.textBaseline='middle';
        rows.forEach((row,i)=>c.fillText(row,left?(1500-width)/2:750,center+(i-(rows.length-1)/2)*size*1.32));
    }
    fill('#fffaf0');
    switch(style){
        case 'letter':
            photo(90,90,1320,995);
            text(title,1240,210,106,'#443024',pen,1230,true);
            text(message,1600,490,76,'#443024',pen,1230,true);
            fill('#af6b46',135,1900,150,6);break;
        case 'film':
            fill('#211f1a');photo(48,125,1404,1640,'sepia(0.32) saturate(.88) contrast(1.1)');
            for(let i=0;i<17;i++)fill('#dbbb82',52+i*84,42,48,32);
            text(title,1845,130,76,'#ffcc88',sans);text(message,1940,95,50,'#f9a258','monospace');break;
        case 'cinema':
            photo(0,0,1500,2000,'contrast(1.12) saturate(.76)');shade();
            text(title,1510,380,170,'#fff3ce',sans);text(message,1810,185,57,'#fff');break;
        case 'memory':
            photo(0,0,1500,2000);shade();
            text(title,1510,280,96,'#fff9ea');text(message,1770,220,76,'#fff9ea',pen);break;
        case 'thanks':
            rule(55,55,1390,1890,'#a18047');rule(72,72,1356,1856,'#a18047');
            text(title,285,310,126,'#644525');photo(190,490,1120,880);
            text(message,1630,390,62,'#482f1e',serif,1120);break;
        case 'proposal':
            fill('#f8eae6');photo(0,0,1500,1400);
            text(title,1570,260,106,'#723f3c');text(message,1820,210,64,'#713b37',pen);break;
        case 'instant':
            fill('#fcfaf7');photo(95,96,1310,1310);
            text(title,1580,265,138,'#31353d',pen);text(message,1820,170,64,'#4b5563',pen);break;
        case 'grad':
            fill('#162f4a');photo(80,80,1340,1310);rule(55,55,1390,1890,'#d9bd7d');
            text(title,1550,250,103,'#f5d69e');text(message,1800,190,60,'#fff');break;
        case 'verse':
            fill('#e7ebde');text(title,350,400,109,'#374a3e');
            text(message,680,210,55,'#445749');photo(80,855,1340,1065);break;
        case 'cover':
            photo(0,0,1500,2000);fill('#13141955',0,0,1500,340);
            text(title,175,300,165,'#fff',sans);shade();
            text(message,1750,315,78,'#fff',sans,1270,true);break;
    }
    return fits;
}
