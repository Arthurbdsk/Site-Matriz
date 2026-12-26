import { pilaresCreche } from "./adaptacao-creche";
import { pilaresAtividade } from "./atividade-fisica";
import { pilaresAudicao } from "./audicao";
import { pilaresAusencia } from "./ausencia";
import { pilaresCafeManha } from "./cafe-manha";
import { pilaresCafeina } from "./cafeina";
import { pilaresConstipacao } from "./constipacao";
import { pilaresCoordenacao } from "./coordenacao";
import { pilaresCyberbullying } from "./cyberbullying";
import { pilaresDegluticao } from "./degluticao";
import { pilaresDepressao } from "./depressao-adolescente";
import { pilaresEnxaqueca } from "./enxaqueca";
import { pilaresEscolaNova } from "./escola-nova";
import { pilaresFerro } from "./ferro";
import { pilaresGagueiraEscola } from "./gagueira-escola";
import { pilaresPrematuro } from "./idade-corrigida";
import { pilaresJogos } from "./jogos";
import { pilaresLeituraCompartilhada } from "./leitura-compartilhada";
import { pilaresLuto } from "./luto";
import { pilaresMutismo } from "./mutismo";
import { pilaresAndar } from "./primeiros-passos";
import { pilaresRevisao } from "./revisao-espacada";
import { pilaresSentarW } from "./sentar-w";
import { pilaresSonoAdolescente } from "./sono-adolescente";
import { pilaresTarefas } from "./tarefas";
import { pilaresTerrorNoturno } from "./terror-noturno";
import { pilaresTiques } from "./tiques";
import { pilaresToc } from "./toc";
import { pilaresVape } from "./vape";
import { pilaresVisao } from "./visao";

export const editorialPosts = [
  ...pilaresCreche,
  ...pilaresAtividade,
  ...pilaresAudicao,
  ...pilaresAusencia,
  ...pilaresCafeManha,
  ...pilaresCafeina,
  ...pilaresConstipacao,
  ...pilaresCoordenacao,
  ...pilaresCyberbullying,
  ...pilaresDegluticao,
  ...pilaresDepressao,
  ...pilaresEnxaqueca,
  ...pilaresEscolaNova,
  ...pilaresFerro,
  ...pilaresGagueiraEscola,
  ...pilaresPrematuro,
  ...pilaresJogos,
  ...pilaresLeituraCompartilhada,
  ...pilaresLuto,
  ...pilaresMutismo,
  ...pilaresAndar,
  ...pilaresRevisao,
  ...pilaresSentarW,
  ...pilaresSonoAdolescente,
  ...pilaresTarefas,
  ...pilaresTerrorNoturno,
  ...pilaresTiques,
  ...pilaresToc,
  ...pilaresVape,
  ...pilaresVisao,
];

export const editorialRelated: Record<string, string[]> = {
  "crianca-chora-na-entrada-da-creche-adaptacao": ["/blog/ansiedade-infantil-sinais", "/blog/meu-filho-mudou-de-escola-nao-fez-amigos"],
  "crianca-nao-gosta-de-esporte-como-incentivar-movimento": ["/blog/crianca-tropeca-derruba-objetos-transtorno-coordenacao", "/blog/crianca-senta-em-w-faz-mal"],
  "meu-filho-nao-responde-quando-chamo-audicao": ["/blog/atraso-de-fala-quando-procurar-ajuda", "/blog/crianca-nao-enxerga-o-quadro-miopia"],
  "crianca-olhar-parado-crise-de-ausencia": ["/blog/meu-filho-e-distraido-ou-tem-tdah", "/blog/concussao-infantil-volta-a-escola"],
  "crianca-nao-quer-tomar-cafe-da-manha-antes-da-escola": ["/blog/anemia-infantil-falta-de-ferro-sinais", "/blog/adolescente-dorme-tarde-nao-acorda-para-escola"],
  "energetico-adolescente-cafeina-sono": ["/blog/adolescente-dorme-tarde-nao-acorda-para-escola", "/blog/crianca-nao-quer-tomar-cafe-da-manha-antes-da-escola"],
  "crianca-segura-o-coco-constipacao": ["/blog/desfralde-atipico", "/blog/xixi-na-cama-crianca-quando-procurar-ajuda"],
  "crianca-tropeca-derruba-objetos-transtorno-coordenacao": ["/blog/o-que-faz-um-terapeuta-ocupacional", "/blog/crianca-senta-em-w-faz-mal"],
  "meu-filho-sofre-cyberbullying-grupo-escola": ["/blog/bullying-crianca-atipica", "/blog/meu-filho-mudou-de-escola-nao-fez-amigos"],
  "crianca-tosse-engasga-ao-comer-degluticao": ["/blog/o-que-e-seletividade-alimentar", "/blog/seletividade-alimentar-infantil"],
  "adolescente-irritado-isolado-sinais-depressao": ["/blog/como-contar-crianca-que-pai-mae-morreu", "/blog/adolescente-dorme-tarde-nao-acorda-para-escola"],
  "dor-de-cabeca-crianca-enxaqueca": ["/blog/crianca-nao-enxerga-o-quadro-miopia", "/blog/concussao-infantil-volta-a-escola"],
  "meu-filho-mudou-de-escola-nao-fez-amigos": ["/blog/recusa-escolar", "/blog/meu-filho-sofre-cyberbullying-grupo-escola"],
  "anemia-infantil-falta-de-ferro-sinais": ["/blog/crianca-nao-quer-tomar-cafe-da-manha-antes-da-escola", "/blog/o-que-e-seletividade-alimentar"],
  "crianca-gagueja-na-escola-leitura-e-apresentacao": ["/blog/gagueira-infantil", "/blog/bullying-crianca-atipica"],
  "prematuro-idade-corrigida-acompanhar-desenvolvimento": ["/blog/bebe-demora-para-andar-quando-procurar-pediatra", "/blog/atraso-de-fala-quando-procurar-ajuda"],
  "adolescente-joga-muito-videogame-quando-preocupar": ["/blog/adolescente-dorme-tarde-nao-acorda-para-escola", "/blog/meu-filho-sofre-cyberbullying-grupo-escola"],
  "como-ler-em-voz-alta-com-meu-filho": ["/blog/brincadeiras-que-estimulam-a-linguagem", "/blog/sinais-de-dislexia"],
  "como-contar-crianca-que-pai-mae-morreu": ["/blog/adolescente-irritado-isolado-sinais-depressao", "/blog/explicar-mudancas-e-perdas"],
  "crianca-fala-em-casa-mas-nao-na-escola-mutismo-seletivo": ["/blog/ansiedade-infantil-sinais", "/blog/crianca-gagueja-na-escola-leitura-e-apresentacao"],
  "bebe-demora-para-andar-quando-procurar-pediatra": ["/blog/prematuro-idade-corrigida-acompanhar-desenvolvimento", "/blog/crianca-senta-em-w-faz-mal"],
  "como-estudar-com-pausas-revisao-espacada": ["/blog/quando-o-reforco-escolar-e-necessario", "/blog/licao-de-casa-com-tdah"],
  "crianca-senta-em-w-faz-mal": ["/blog/crianca-tropeca-derruba-objetos-transtorno-coordenacao", "/blog/crianca-anda-na-ponta-do-pe"],
  "adolescente-dorme-tarde-nao-acorda-para-escola": ["/blog/energetico-adolescente-cafeina-sono", "/blog/adolescente-joga-muito-videogame-quando-preocupar"],
  "tarefas-de-casa-criancas-por-idade-autonomia": ["/blog/funcoes-executivas-o-que-sao", "/blog/o-que-faz-um-terapeuta-ocupacional"],
  "crianca-acorda-gritando-terror-noturno-pesadelo": ["/blog/crianca-ronca-toda-noite", "/blog/sono-infantil-e-neurodesenvolvimento"],
  "tiques-infantis-piscar-pigarrear-tourette": ["/blog/crianca-repete-rituais-quando-pode-ser-toc", "/blog/estereotipias-devo-impedir"],
  "crianca-repete-rituais-quando-pode-ser-toc": ["/blog/tiques-infantis-piscar-pigarrear-tourette", "/blog/ansiedade-infantil-sinais"],
  "descobri-que-meu-filho-usa-vape-como-conversar": ["/blog/adolescente-irritado-isolado-sinais-depressao", "/blog/energetico-adolescente-cafeina-sono"],
  "crianca-nao-enxerga-o-quadro-miopia": ["/blog/dor-de-cabeca-crianca-enxaqueca", "/blog/meu-filho-nao-responde-quando-chamo-audicao"],
};
