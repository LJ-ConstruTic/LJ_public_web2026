export function parseInlineMarkdown(text: string): string {
    console.log('[parseInlineMarkdown] ENTRADA:', text.substring(0, 50));
    let parsed = text;
    parsed = parsed.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
    parsed = parsed.replace(/\n/g, '<br>');
    console.log('[parseInlineMarkdown] SALIDA:', parsed.substring(0, 50));
    return parsed;
}