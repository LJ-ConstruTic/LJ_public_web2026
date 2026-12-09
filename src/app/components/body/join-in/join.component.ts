import { ChangeDetectionStrategy, Component, computed, effect, inject, input, signal, untracked } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { Block } from '../../../core/model/component-dto';
import { JoinInFormComponent } from './join-in-form/join-form.component';
import { DialogModule } from 'primeng/dialog';
import { TranslateService } from '@ngx-translate/core';
import { orderBlocksRecursively } from '../../../core/utils/order-blocks.utils';
import { ComponentAppStore } from '../../../store/component/component.store';
import { buildLayoutFlow } from '../../../core/utils/layout-flow.utils';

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

  readonly layoutFlow = computed(() => buildLayoutFlow(this.blocks()));

  readonly allJobNames = computed(() => {
    const jobs: string[] = [];
    for (const item of this.layoutFlow()) {
      if (item.type === 'grid') {
        for (const card of item.cards) {
          for (const child of card.children) {
            jobs.push(child.content ?? '');
          }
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

  openApplicationForm(jobName: string): void {
    this.selectedJob.set(jobName);
    this.showFormDialog.set(true);
  }

  closeApplicationForm(): void {
    this.showFormDialog.set(false);
    this.selectedJob.set(null);
  }

}