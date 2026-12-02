import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { Block } from '../../../core/model/component-dto';

@Component({
  selector: 'join',
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './join.component.html',
  styleUrl: './join.component.scss',
})
export class JoinInComponent {
  readonly blocks = input.required<Block[]>();

  readonly buttonText = computed(() => {
    const block = this.blocks().find(block => block.htmlTag === 'a');
    return block?.content ?? '';
  });

  readonly layoutFlow = computed(() => this.buildLayoutFlow(this.blocks()));

  buildLayoutFlow(blocks: Block[]): Array<{ type: 'text'; block: Block } | { type: 'grid'; cards: { id: string; category: string; job: string; details: Block[] }[] }> {
    const flowArray: Array<
      { type: 'text'; block: Block } |
      { type: 'grid'; cards: { id: string; category: string; job: string; details: Block[] }[] }
    > = [];

    let cardStructure: { id: string; category: string; job: string; details: Block[] }[] = [];

    for (const block of blocks) {
      const isButton = block.htmlTag === 'a';
      const isJobCategory = block.children.some(child => child.children.length > 0); // cuando una card tiene 3 niveles es un job category

      if (isButton) {
        continue;
      }

      if (isJobCategory) {
        for (const job of block.children) {
          cardStructure.push({
            id: job.id,
            category: block.content ?? '',
            job: job.content ?? '',
            details: job.children,
          });
        }
        continue;
      }

      // Para cuando tras acumular cards encontremos otra cosa
      if (cardStructure.length > 0) {
        flowArray.push({ type: 'grid', cards: [...cardStructure] });
        cardStructure = [];
      }

      flowArray.push({ type: 'text', block });
    }

    if (cardStructure.length > 0) {
      flowArray.push({ type: 'grid', cards: [...cardStructure] });
    }

    return flowArray;
  }

}