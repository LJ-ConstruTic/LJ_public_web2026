import { Block } from "../model/component-dto";

export function buildLayoutFlow(blocks: Block[]): Array<
    { type: 'text'; block: Block } |
    { type: 'grid'; cards: Block[] }
> {
    const flowArray: Array<
        { type: 'text'; block: Block } |
        { type: 'grid'; cards: Block[] }
    > = [];

    let pendingCards: Block[] = [];

    for (const block of blocks) {
        const isButton = block.htmlTag === 'a';
        const isCardContainer = block.children.length > 0;

        if (isButton) {
            continue;
        }

        if (isCardContainer) {
            pendingCards.push(block);
            continue;
        }

        if (pendingCards.length > 0) {
            flowArray.push({ type: 'grid', cards: [...pendingCards] });
            pendingCards = [];
        }

        flowArray.push({ type: 'text', block });
    }

    if (pendingCards.length > 0) {
        flowArray.push({ type: 'grid', cards: [...pendingCards] });
    }

    return flowArray;
}