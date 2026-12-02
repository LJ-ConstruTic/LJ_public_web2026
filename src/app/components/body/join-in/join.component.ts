import { ChangeDetectionStrategy, Component, computed, effect, ElementRef, inject, input, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ComponentAppStore } from '../../../store/component/component.store';
import { Block } from '../../../core/model/component-dto';
import { JOIN_CATEGORY_DICTIONARY } from '../../../core/dictionary/join-category.dictionary';

@Component({
  selector: 'join',
  imports: [ReactiveFormsModule, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './join.component.html',
  styleUrl: './join.component.scss',
})
export class JoinInComponent {
  readonly blocks = input.required<Block[]>();

  private getBlocksByCategory(category: string): Block[] {
    if (!(category in JOIN_CATEGORY_DICTIONARY)) {
      return [];
    }
    return this.blocks().filter(
      block => block.properties['category'] === category
    );
  }

  readonly titleBlock = computed(() => {
    const blocks = this.getBlocksByCategory('title');
    return blocks[0] ?? null;
  });

  readonly jobCategories = computed(() => {
    const categories = this.getBlocksByCategory('job-category');
    return categories;
  });

  readonly buttonText = computed(() => {
    const block = this.blocks().find(block => block.htmlTag === 'a');
    return block?.content ?? '';
  });

  constructor() {
    effect(() => {
      for (const block of this.blocks()) {
        const category = block.properties['category'] as string ?? '';
        if (category && !(category in JOIN_CATEGORY_DICTIONARY) && block.htmlTag !== 'a') {

        }
      }
    });
  }
}

