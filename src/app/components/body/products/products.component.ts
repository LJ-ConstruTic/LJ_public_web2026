import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, computed, inject, input } from "@angular/core";
import { LanguageStore } from "../../../store/language/language.store";
import { ComponentAppStore } from "../../../store/component/component.store";
import { Router } from "@angular/router";
import { Block } from "../../../core/model/component-dto";
import { TranslateModule } from "@ngx-translate/core";

@Component({
    selector: "products",
    standalone: true,
    imports: [CommonModule, TranslateModule],
    providers: [],
    changeDetection: ChangeDetectionStrategy.OnPush,
    templateUrl: './products.component.html',
    styleUrl: './products.component.scss'
})
export class ProductsComponent {
    readonly block = input.required<Block>();

    readonly router = inject(Router);
    readonly componentStore = inject(ComponentAppStore);
    readonly languageStore = inject(LanguageStore);

    readonly productsTitle = computed(() => {
        const title = this.block().content ?? '';
        return title;
    });

    readonly productTextBlocks = computed(() => {
        const textChildren = this.block().children.filter(
            child => child.type === 'text'
        );
        return textChildren;
    });

    readonly productCards = computed(() => {
        const cards = this.block().children.filter(
            child => child.properties['productId'] != null
        );
        return cards;
    });

    readonly featuredProduct = computed(() => {
        return this.productCards().find(product => this.isOcubo6D(product)) ?? null;
    });

    readonly featuredProductDescription = computed(() => {
        const product = this.featuredProduct();
        if (!product) return '';

        return product.children.find(child => child.type === 'text')?.content ?? '';
    });

    readonly regularProductCards = computed(() => {
        const featuredId = this.featuredProduct()?.id;
        return this.productCards().filter(product => product.id !== featuredId);
    });

    hasProductDestination(product: Block): boolean {
        return Boolean(product.properties['productId'] || product.properties['page']);
    }

    private isOcubo6D(product: Block): boolean {
        const searchableValues = [
            product.content,
            product.key,
            product.properties['name'],
            product.properties['code'],
            product.properties['productKey'],
        ];

        return searchableValues.some(value =>
            typeof value === 'string' && value.toLowerCase().replace(/[^a-z0-9]/g, '').includes('ocubo6d')
        );
    }

    navigateToProduct(productBlock: Block): void {
        const productId = productBlock.properties['productId'];
        const pageSlag = productBlock.properties['page'];
        const lang = this.languageStore.$selectedCodeLang();

        if (typeof productId === 'string' && typeof pageSlag === 'string' && lang) {
            this.componentStore.loadPageBySlug({ slug: pageSlag, lang });
            this.router.navigate(['/product-detail', productId]);
        }
    }

}
