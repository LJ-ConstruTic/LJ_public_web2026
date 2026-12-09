import { ChangeDetectionStrategy, Component, effect, inject, untracked } from "@angular/core";
import { ComponentAppStore } from "../../store/component/component.store";
import { CommonModule } from "@angular/common";
import { LanguageStore } from "../../store/language/language.store";
import { HomeComponent } from "./home/home.component";

@Component({
  selector: "body-page",
  standalone: true,
  imports: [CommonModule, HomeComponent],
  providers: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './body-page.component.html',
  styleUrl: './body-page.component.scss'
})
export class BodyPageComponent {

  private componentStore = inject(ComponentAppStore);
  private readonly languageStore = inject(LanguageStore);

  readonly $loading = this.componentStore.$loading;

  constructor() {
    effect(() => {
      const langCode = this.languageStore.$selectedCodeLang();
      if (!langCode) return;

      untracked(() => { // pages you can found on home page
        this.componentStore.loadPageBySlug({ slug: 'page-home', lang: langCode });
        this.componentStore.loadPageBySlug({ slug: 'page-contact', lang: langCode });
        this.componentStore.loadPageBySlug({ slug: 'carousel', lang: langCode });
        this.componentStore.loadPageBySlug({ slug: 'projects', lang: langCode });
        this.componentStore.loadPageBySlug({ slug: 'work-finished', lang: langCode });
      });
    });
  }

  ngOnInit() {

  }
}