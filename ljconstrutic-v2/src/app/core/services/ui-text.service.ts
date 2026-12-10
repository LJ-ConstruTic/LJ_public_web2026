import { inject, Injectable } from '@angular/core';
import { LanguageService } from './language.service';

const PT = {
  'skip.content': 'Saltar para o conteúdo',
  'nav.label': 'Navegação principal',
  'nav.open': 'Abrir menu',
  'nav.close': 'Fechar menu',
  'nav.home': 'Página inicial',
  'nav.about': 'Empresa',
  'nav.services': 'Serviços',
  'nav.product': 'oCuBo6D',
  'nav.contact': 'Contactos',
  'theme.toggle': 'Alternar tema',
  'language.label': 'Idioma',
  'content.loading': 'A carregar conteúdo…',
  'content.error': 'Não foi possível carregar o conteúdo.',
  'content.retry': 'Tentar novamente',
  'content.fallback': 'Conteúdo apresentado no idioma de fallback.',
  'action.more': 'Saber mais',
  'contact.name': 'Nome',
  'contact.phone': 'Telefone',
  'contact.email': 'E-mail',
  'contact.message': 'Como podemos ajudar?',
  'contact.send': 'Enviar pedido',
  'contact.sending': 'A enviar…',
  'contact.success': 'Pedido enviado. Guardámos a referência para acompanhamento.',
  'contact.error': 'Não foi possível enviar. Os seus dados permanecem no formulário.',
  'contact.required': 'Campo obrigatório.',
  'contact.emailError': 'Introduza um e-mail válido.',
  'footer.rights': 'Todos os direitos reservados.',
  'footer.preview': 'Pré-visualização de desenvolvimento',
  'notFound.title': 'Página não encontrada',
  'notFound.body': 'A página pedida não está disponível ou mudou de endereço.',
  'notFound.home': 'Voltar ao início',
} as const;

type UiKey = keyof typeof PT;

const ES: Partial<Record<UiKey, string>> = {
  'skip.content': 'Saltar al contenido',
  'nav.label': 'Navegación principal',
  'nav.open': 'Abrir menú',
  'nav.close': 'Cerrar menú',
  'nav.home': 'Página de inicio',
  'nav.about': 'Empresa',
  'nav.services': 'Servicios',
  'nav.product': 'oCuBo6D',
  'nav.contact': 'Contacto',
  'theme.toggle': 'Cambiar tema',
  'language.label': 'Idioma',
  'content.loading': 'Cargando contenido…',
  'content.error': 'No se pudo cargar el contenido.',
  'content.retry': 'Intentar de nuevo',
  'content.fallback': 'Contenido mostrado en el idioma de respaldo.',
  'action.more': 'Saber más',
  'contact.name': 'Nombre',
  'contact.phone': 'Teléfono',
  'contact.email': 'Correo electrónico',
  'contact.message': '¿Cómo podemos ayudar?',
  'contact.send': 'Enviar solicitud',
  'contact.sending': 'Enviando…',
  'contact.success': 'Solicitud enviada. Hemos guardado la referencia de seguimiento.',
  'contact.error': 'No se pudo enviar. Sus datos siguen en el formulario.',
  'contact.required': 'Campo obligatorio.',
  'contact.emailError': 'Introduzca un correo válido.',
  'footer.rights': 'Todos los derechos reservados.',
  'notFound.title': 'Página no encontrada',
  'notFound.body': 'La página solicitada no está disponible o ha cambiado de dirección.',
  'notFound.home': 'Volver al inicio',
};

const EN: Partial<Record<UiKey, string>> = {
  'skip.content': 'Skip to content',
  'nav.label': 'Primary navigation',
  'nav.open': 'Open menu',
  'nav.close': 'Close menu',
  'nav.home': 'Home page',
  'nav.about': 'Company',
  'nav.services': 'Services',
  'nav.product': 'oCuBo6D',
  'nav.contact': 'Contact',
  'theme.toggle': 'Toggle theme',
  'language.label': 'Language',
  'content.loading': 'Loading content…',
  'content.error': 'The content could not be loaded.',
  'content.retry': 'Try again',
  'content.fallback': 'Content is being shown in the fallback language.',
  'action.more': 'Learn more',
  'contact.name': 'Name',
  'contact.phone': 'Phone',
  'contact.email': 'Email',
  'contact.message': 'How can we help?',
  'contact.send': 'Send request',
  'contact.sending': 'Sending…',
  'contact.success': 'Request sent. We saved its reference for follow-up.',
  'contact.error': 'The request could not be sent. Your details remain in the form.',
  'contact.required': 'This field is required.',
  'contact.emailError': 'Enter a valid email address.',
  'footer.rights': 'All rights reserved.',
  'notFound.title': 'Page not found',
  'notFound.body': 'The requested page is unavailable or has moved.',
  'notFound.home': 'Back to home',
};

@Injectable({ providedIn: 'root' })
export class UiTextService {
  private readonly language = inject(LanguageService);
  private readonly dictionaries: Record<string, Partial<Record<UiKey, string>>> = { pt: PT, es: ES, en: EN };

  text(key: UiKey): string {
    return this.dictionaries[this.language.current()]?.[key] ?? PT[key];
  }
}
