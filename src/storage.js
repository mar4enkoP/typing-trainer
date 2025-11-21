let textValue = "Typing consistently every single day helps develop automatic muscle memory, allowing smooth and accurate writing even during long sessions.";
let textValue2 = "Привет, как дела сегодня? Я пытаюсь печатать быстрее и аккуратнее, чтобы выводить длинные фразы на автопилоте без ошибок и остановок.";
let textValue3 = "Heute übe ich schnelles und präzises Tippen, damit ich komplexe Texte flüssig schreiben kann, ohne ständig nach den richtigen Tasten zu suchen.";
let textValue4 = "function sumArray(arr){ return arr.reduce((total,n)=>total+n,0);}console.log(\"Result:\",sumArray([3,7,12,4,9]));\n";



export let variants = [];

if (localStorage.getItem('variants')) {
    variants = JSON.parse(localStorage.getItem('variants'));
}
else {
    const newVariants = [textValue, textValue2, textValue3, textValue4];
    variants.unshift(...newVariants);
    localStorage.setItem('variants', JSON.stringify([variants]))
}

localStorage.setItem('variants', JSON.stringify(variants));
