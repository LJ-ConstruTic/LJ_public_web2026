import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, computed, effect, inject, input, untracked } from "@angular/core";
import { ComponentAppStore } from "../../../store/component/component.store";
import { LanguageStore } from "../../../store/language/language.store";
import { orderBlocksRecursively } from "../../../core/utils/order-blocks.utils";
import { buildLayoutFlow } from "../../../core/utils/layout-flow.utils";
import { parseInlineMarkdown } from "../../../core/utils/parseLineMarkdown.utils";
import { Block } from "../../../core/model/component-dto";


@Component({
    selector: 'projects',
    standalone: true,
    imports: [CommonModule],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './projects.component.html',
    styleUrl: './projects.component.scss',
})
export class ProjectsComponent {
    readonly block = input.required<Block>();
    private readonly componentStore = inject(ComponentAppStore);
    private readonly languageStore = inject(LanguageStore);

    private readonly projectsSections = this.componentStore.getSectionsBySlug('projects');
    private readonly workFinishedSections = this.componentStore.getSectionsBySlug('work-finished');

    readonly parseInlineMarkdown = parseInlineMarkdown;

    // Bloques ordenados de proyectos en curso
    readonly projectsBlocks = computed(() => {
        const sections = this.projectsSections();
        if (sections.length === 0) return [];
        return orderBlocksRecursively(sections[0].blocks);
    });

    // Bloques ordenados de trabajo finalizado
    readonly workFinishedBlocks = computed(() => {
        const sections = this.workFinishedSections();
        if (sections.length === 0) return [];
        return orderBlocksRecursively(sections[0].blocks);
    });

    // Layout flow de proyectos en curso
    readonly projectsFlow = computed(() => {
        return buildLayoutFlow(this.projectsBlocks());
    });

    // Layout flow de trabajo finalizado
    readonly workFinishedFlow = computed(() => {
        return buildLayoutFlow(this.workFinishedBlocks());
    });

    constructor() {
        effect(() => {
            const lang = this.languageStore.$selectedCodeLang();
            if (!lang) return;
            untracked(() => {
                this.componentStore.loadPageBySlug({ slug: 'projects', lang });
                this.componentStore.loadPageBySlug({ slug: 'work-finished', lang });
            });
        });
    }

}