/**
 * Ponto único de envio das inscrições.
 *
 * PROTÓTIPO: nada é enviado, gravado (nem em localStorage) ou escrito no console.
 *
 * Para ligar a API, troque o corpo da função por algo como:
 *
 *   const resposta = await fetch(`${import.meta.env.VITE_API_URL}/inscricoes/${tipo}`, {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(dados),
 *   });
 *   if (!resposta.ok) throw new Error('Falha no envio');
 *
 * São dados de saúde (LGPD): use HTTPS, valide tudo de novo no servidor e restrinja o acesso.
 *
 * @param {'atendimento' | 'psicologos'} tipo
 * @param {object} dados
 */
// eslint-disable-next-line no-unused-vars
export async function enviarInscricao(tipo, dados) {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return { simulado: true };
}
