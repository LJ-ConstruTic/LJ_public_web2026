import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { Block } from '../../../core/model/component-dto';
import { JoinInFormComponent } from './join-in-form/join-form.component';
import { DialogModule } from 'primeng/dialog';
import { TranslateService } from '@ngx-translate/core';
import { orderBlocksRecursively } from '../../../core/utils/order-blocks.utils';
import { ComponentAppStore } from '../../../store/component/component.store';

@Component({
  selector: 'join',
  imports: [ReactiveFormsModule, JoinInFormComponent, DialogModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './join.component.html',
  styleUrl: './join.component.scss',
})
export class JoinInComponent {
  private readonly componentStore = inject(ComponentAppStore);
  private readonly translateService = inject(TranslateService);

  private readonly formPageSections = this.componentStore.getSectionsBySlug('join-in-form');


  readonly blocks = input.required<Block[]>();
  readonly selectedJob = signal<string | null>(null);
  readonly showFormDialog = signal(false);

  readonly buttonText = computed(() => {
    const block = this.blocks().find(block => block.htmlTag === 'a');
    return block?.content ?? '';
  });

  readonly layoutFlow = computed(() => this.buildLayoutFlow(this.blocks()));

  readonly allJobNames = computed(() => {
    const jobs: string[] = [];
    for (const item of this.layoutFlow()) {
      if (item.type === 'grid') {
        for (const card of item.cards) {
          jobs.push(card.job);
        }
      }
    }
    return jobs;
  });

  readonly formBlocks = computed(() => {
    const sections = this.formPageSections();
    if (sections.length === 0) return [];
    return orderBlocksRecursively(sections[0].blocks);
});

constructor() {
    effect(() => {
        const lang = this.translateService.currentLang;
        untracked(() => {
            this.componentStore.loadPageBySlug({ slug: 'join-in-form', lang });
        });
    });
}

  buildLayoutFlow(blocks: Block[]): Array<{ type: 'text'; block: Block } | { type: 'grid'; cards: { id: string; category: string; job: string; details: Block[] }[] }> {
    const flowArray: Array<
      { type: 'text'; block: Block } |
      { type: 'grid'; cards: { id: string; category: string; job: string; details: Block[] }[] }
    > = [];

    let cardStructure: { id: string; category: string; job: string; details: Block[] }[] = [];

    for (const block of blocks) {
      const isButton = block.htmlTag === 'a';
      const isJobCategory = block.children.length > 0; // cuando una card tiene 3 niveles es un job category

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

  openApplicationForm(jobName: string): void {
    this.selectedJob.set(jobName);
    this.showFormDialog.set(true);
  }

  closeApplicationForm(): void {
    this.showFormDialog.set(false);
    this.selectedJob.set(null);
  }

}