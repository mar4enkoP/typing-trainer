
export function renderVariant(text,id) {
    const block = document.createElement('button');
    block.id = 'variant-'+id;
    block.className = "variant";
    block.textContent = text.slice(0, 17);
    block.title = text;
    return block;
}