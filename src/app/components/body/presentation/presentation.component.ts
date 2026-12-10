import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CarouselModule } from 'primeng/carousel';
import { Block } from '../../../core/model/component-dto';

interface PresentationSlide {
  content: string;
  imageUrl: string | null;
  imageAlt: string;
  imageWidth: number | null;
  imageHeight: number | null;
  language?: string;
}

const fallbackSlides: readonly PresentationSlide[] = [
  {
    content: 'Construção com rigor em cada etapa.',
    imageUrl: 'img/carrusel/construcao.jpg',
    imageAlt: 'Estrutura de betão e andaimes numa obra em execução',
    imageWidth: 1672,
    imageHeight: 941,
    language: 'pt',
  },
  {
    content: 'Reabilitação de edifícios e espaços.',
    imageUrl: 'img/carrusel/reabilitacao.jpg',
    imageAlt: 'Edifício renovado com fachada de pedra e vidro',
    imageWidth: 1672,
    imageHeight: 941,
    language: 'pt',
  },
  {
    content: 'Soluções digitais para gerir projetos.',
    imageUrl: 'img/carrusel/informatica.jpg',
    imageAlt: 'Equipa a analisar um painel de gestão de obras',
    imageWidth: 1672,
    imageHeight: 941,
    language: 'pt',
  },
];

@Component({
  selector: 'presentation',
  standalone: true,
  imports: [CarouselModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './presentation.component.html',
  styleUrls: ['./presentation.component.scss'],
})
export class PresentationComponent {
  readonly block = input.required<Block>();

  readonly carouselSlides = computed<PresentationSlide[]>(() => {
    const block = this.block();
    const cmsSlides = [...block.children]
      .sort((first, second) => first.order - second.order)
      .map((slide, index) => {
        const media = slide.media[0] ?? block.media[index] ?? block.media[0] ?? null;

        return {
          content: slide.content ?? '',
          imageUrl: media?.url ?? null,
          imageAlt: slide.altText ?? slide.content ?? '',
          imageWidth: media?.width ?? null,
          imageHeight: media?.height ?? null,
        };
      })
      .filter((slide) => slide.content || slide.imageUrl);

    return cmsSlides.length > 0 ? cmsSlides : [...fallbackSlides];
  });

  private readonly prefersReducedMotion =
    typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  readonly autoplayInterval = computed(() =>
    this.carouselSlides().length > 1 && !this.prefersReducedMotion ? 6500 : 0,
  );
}
