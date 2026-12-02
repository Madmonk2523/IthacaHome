/* IthacaHome leasing guide. Local decision tree only; no network or persistence. */
(function (global) {
  'use strict';
  const languageOf = value => {
    const base = String(value || 'en').toLowerCase().split('-')[0];
    return ['en','es','fr','pt','zh'].includes(base) ? base : 'en';
  };
  // English source strings serve as stable keys; columns: Spanish, French, Portuguese, Simplified Chinese.
  const translations = new Map([
    ["Compare properties",["Comparar propiedades","Comparer les résidences","Comparar imóveis","比较住宅"]],
    ["Check availability",["Consultar disponibilidad","Vérifier les disponibilités","Consultar disponibilidade","查询空房"]],
    ["Request a tour",["Solicitar una visita","Demander une visite","Solicitar uma visita","预约看房"]],
    ["See floor plans",["Ver planos","Voir les plans","Ver plantas","查看户型图"]],
    ["Ask about rent",["Consultar el alquiler","Se renseigner sur le loyer","Consultar o aluguel","咨询租金"]],
    ["Leasing basics",["Información sobre el alquiler","Informations sur la location","Informações sobre a locação","租赁常见问题"]],
    ["Location and contact",["Ubicación y contacto","Adresse et contact","Localização e contato","地址与联系方式"]],
    ["Plaza East floor plans",["Planos de Plaza East","Plans de Plaza East","Plantas de Plaza East","Plaza East 户型图"]],
    ["Summerhill floor plans",["Planos de Summerhill","Plans de Summerhill","Plantas de Summerhill","Summerhill 户型图"]],
    ["Email leasing",["Escribir al equipo de alquiler","Écrire à l’équipe de location","Enviar e-mail à equipe de locação","电邮联系租赁团队"]],
    ["Call (607) 379-6001",["Llamar al (607) 379-6001","Appeler le (607) 379-6001","Ligar para (607) 379-6001","拨打 (607) 379-6001"]],
    ["Open leasing inquiry",["Abrir el formulario de consulta","Ouvrir le formulaire de demande","Abrir o formulário de consulta","打开租房咨询表"]],
    ["Open tour inquiry",["Abrir la solicitud de visita","Ouvrir la demande de visite","Abrir a solicitação de visita","打开看房申请表"]],
    ["Are homes furnished?",["¿Las viviendas están amuebladas?","Les logements sont-ils meublés ?","Os imóveis são mobiliados?","房屋配有家具吗？"]],
    ["How long are leases?",["¿Cuánto duran los contratos?","Quelle est la durée des baux ?","Qual é a duração dos contratos?","租期通常是多久？"]],
    ["Are internet and cable included?",["¿Se incluyen internet y TV por cable?","Internet et la télévision par câble sont-ils inclus ?","Internet e TV a cabo estão incluídas?","包含网络和有线电视吗？"]],
    ["Can I bring a pet?",["¿Puedo tener mascota?","Puis-je avoir un animal ?","Posso ter um animal de estimação?","可以养宠物吗？"]],
    ["Can I sublet?",["¿Puedo subarrendar?","Puis-je sous-louer ?","Posso sublocar?","可以转租吗？"]],
    ["Homes are generally unfurnished, even though some gallery photos show furniture. Confirm what’s included in your specific home with leasing.",["Por lo general se alquilan sin muebles, aunque en algunas fotos se ven muebles. Consulta qué se incluye en la vivienda que te interesa.","Les logements sont généralement loués non meublés, même si certaines photos montrent des meubles. Vérifiez auprès de l’équipe ce qui est compris dans le logement qui vous intéresse.","Os imóveis geralmente não são mobiliados, embora algumas fotos mostrem móveis. Confirme com a equipe o que está incluído no imóvel de seu interesse.","房屋通常不带家具，虽然部分照片中有家具。请向租赁团队确认所选房屋具体包含哪些设施。"]],
    ["Leases are typically one year. Ask leasing whether a shorter term is offered for the home you’re considering.",["Los contratos suelen ser de un año. Pregunta si hay plazos más cortos para la vivienda que te interesa.","Les baux durent en général un an. Demandez à l’équipe si une durée plus courte est proposée pour le logement qui vous intéresse.","Os contratos costumam durar um ano. Pergunte à equipe se existe um prazo mais curto para o imóvel de seu interesse.","租期通常为一年。请向租赁团队确认所选房屋是否提供较短租期。"]],
    ["Spectrum internet and cable are listed. Ask leasing whether they’re included for your home and whether any fees apply.",["Internet y TV por cable de Spectrum figuran entre los servicios. Pregunta si están incluidas en tu vivienda y si tienen un coste adicional.","Internet et la télévision par câble de Spectrum sont mentionnés. Vérifiez auprès de l’équipe s’ils sont inclus dans votre logement et si des frais s’appliquent.","Internet e TV a cabo da Spectrum constam na lista. Pergunte se estão incluídas no seu imóvel e se há custos adicionais.","房源资料列出了 Spectrum 的网络和有线电视服务。请向租赁团队确认所选房屋是否包含这些服务，以及是否另收费。"]],
    ["Pets are permitted with conditions. Ask leasing to confirm the current rules and whether they apply to your home and pet.",["Se admiten mascotas con condiciones. Consulta al equipo de alquiler las normas vigentes para tu vivienda y tu mascota.","Les animaux sont acceptés sous certaines conditions. Demandez quelles règles s’appliquent à votre logement et à votre animal.","Animais de estimação são permitidos sob certas condições. Confirme quais regras se aplicam ao seu imóvel e ao seu animal.","可以养宠物，但有条件。请向租赁团队确认适用于所选房屋和宠物的最新规定。"]],
    ["Subletting requires approval from management and from your roommates, if applicable. Ask leasing how to request approval before making arrangements.",["Para subarrendar se necesita la aprobación de la administración y, si corresponde, de tus compañeros de vivienda. Consulta cómo solicitarla antes de hacer planes.","La sous-location nécessite l’accord de la gestion et, le cas échéant, de vos colocataires. Demandez à l’équipe comment obtenir cet accord avant de vous engager.","A sublocação exige aprovação da administração e, quando for o caso, das pessoas com quem você divide o imóvel. Pergunte à equipe como obter a autorização antes de combinar a sublocação.","转租需要管理方批准；如有室友，也需征得其同意。安排转租之前，请向租赁团队咨询如何申请批准。"]],
    ["Either property",["Cualquiera de las dos","L’une ou l’autre","Qualquer um dos dois","两个小区均可"]],
    ["either property",["cualquiera de las dos propiedades","l’une ou l’autre résidence","qualquer um dos dois empreendimentos","任一小区"]],
    ["Looking at {property}? I can help with layouts, common leasing questions or requesting a tour.",["¿Te interesa {property}? Puedo ayudarte con los planos, las preguntas de alquiler o la solicitud de visita.","Vous vous intéressez à {property} ? Je peux vous aider à consulter les plans, répondre aux questions de location ou demander une visite.","Está considerando {property}? Posso ajudar com plantas, dúvidas sobre a locação ou pedidos de visita.","正在了解 {property} 吗？我可以帮你查看户型、解答常见租赁问题或申请看房。"]],
    ["Ask about Plaza East or Summerhill, compare layouts, or get help contacting the leasing team.",["Pregunta por Plaza East o Summerhill, compara planos o consulta cómo contactar con el equipo de alquiler.","Posez une question sur Plaza East ou Summerhill, comparez les plans ou découvrez comment joindre l’équipe de location.","Tire dúvidas sobre Plaza East ou Summerhill, compare plantas ou veja como falar com a equipe de locação.","你可以了解 Plaza East 或 Summerhill，比较户型，或查询如何联系租赁团队。"]],
    ["Plaza East lists 2–4 bedrooms across apartments and townhouses, with a private bathroom for each bedroom. Summerhill lists 2–3 bedroom, two-story townhouses. These are published layouts, not current vacancies.",["Plaza East ofrece planos de apartamentos y casas adosadas de 2 a 4 dormitorios, con baño privado en cada dormitorio. Summerhill ofrece planos de casas adosadas de dos plantas con 2 o 3 dormitorios. Estos planos no indican disponibilidad actual.","Plaza East propose des plans d’appartements et de maisons de ville de 2 à 4 chambres, avec une salle de bains privée pour chaque chambre. Summerhill propose des maisons de ville à deux niveaux de 2 ou 3 chambres. Ces plans ne reflètent pas les disponibilités actuelles.","Plaza East lista plantas de apartamentos e casas geminadas de 2 a 4 quartos, com banheiro privativo em cada quarto. Summerhill lista casas geminadas de dois andares com 2 ou 3 quartos. As plantas não indicam vagas atuais.","Plaza East 公布了 2 至 4 居室的公寓和联排住宅户型，每间卧室均有独立浴室。Summerhill 公布了 2 至 3 居室的两层联排住宅户型。户型信息不代表当前有空房。"]],
    ["About Plaza East",["Sobre Plaza East","À propos de Plaza East","Sobre Plaza East","了解 Plaza East"]],
    ["About Summerhill",["Sobre Summerhill","À propos de Summerhill","Sobre Summerhill","了解 Summerhill"]],
    ["Ask about availability",["Preguntar por disponibilidad","Se renseigner sur les disponibilités","Perguntar sobre disponibilidade","咨询空房"]],
    ["Explore {property}",["Explorar {property}","Découvrir {property}","Conhecer {property}","了解 {property}"]],
    ["a {beds}-bedroom home",["una vivienda de {beds} dormitorios","un logement de {beds} chambres","um imóvel de {beds} quartos","{beds} 居室的房屋"]],
    ["a home with a flexible bedroom count",["una vivienda sin preferencia de número de dormitorios","un logement sans préférence de nombre de chambres","um imóvel sem preferência quanto ao número de quartos","一套卧室数量不限的房屋"]],
    ["Tours are by appointment. Leasing can check options and confirm a time. This chat doesn’t schedule a visit.",["Las visitas son con cita previa. El equipo de alquiler puede revisar las opciones y confirmar una hora. Este asistente no reserva visitas.","Les visites se font sur rendez-vous. L’équipe peut vérifier les possibilités et confirmer un horaire. Cet assistant ne réserve pas de visite.","As visitas são com hora marcada. A equipe de locação pode verificar as opções e confirmar um horário. Este assistente não agenda visitas.","看房需要预约。租赁团队可以查询选项并确认时间。此助手不会安排看房。"]],
    ["Leasing can confirm which homes are available and when. This chat doesn’t have live availability.",["El equipo de alquiler puede confirmar qué viviendas están disponibles y cuándo. Este asistente no consulta la disponibilidad en tiempo real.","L’équipe peut confirmer quels logements sont libres et à partir de quand. Cet assistant n’a pas accès aux disponibilités en temps réel.","A equipe pode confirmar quais imóveis estão disponíveis e a partir de quando. Este assistente não consulta disponibilidade em tempo real.","租赁团队可以确认哪些房屋可租及何时可入住。此助手无法查询实时空房。"]],
    ["Leasing can confirm current rent, fees and lease terms for a specific home. This chat doesn’t quote prices.",["El equipo de alquiler puede confirmar el alquiler, los cargos y las condiciones vigentes de cada vivienda. Este asistente no ofrece precios.","L’équipe peut confirmer le loyer, les frais et les conditions du bail d’un logement précis. Cet assistant ne fournit pas de devis.","A equipe pode confirmar o aluguel, as taxas e as condições vigentes para um imóvel específico. Este assistente não informa preços.","租赁团队可以确认具体房屋的当前租金、费用和租约条款。此助手不提供报价。"]],
    ["Leasing can explain the application process and next steps. This chat doesn’t take reservations or applications.",["El equipo de alquiler puede explicar cómo presentar una solicitud y los siguientes pasos. Este asistente no recibe reservas ni solicitudes.","L’équipe peut vous expliquer comment déposer un dossier et quelles sont les prochaines étapes. Cet assistant ne reçoit ni demandes de location ni réservations.","A equipe pode explicar como fazer a solicitação e quais são os próximos passos. Este assistente não aceita reservas nem solicitações de locação.","租赁团队可以说明申请流程与后续步骤。此助手不接受预订或租房申请。"]],
    ["Ask leasing to confirm the published four-bedroom layout and its room setup.",["Pide al equipo de alquiler que confirme el plano de cuatro dormitorios y cómo están distribuidas las habitaciones.","Demandez à l’équipe de confirmer le plan de quatre chambres et la disposition des pièces.","Peça à equipe de locação para confirmar a planta de quatro quartos e a configuração dos cômodos.","请向租赁团队确认公布的四居室户型及房间配置。"]],
    ["You’re asking about {what} at {where}. {instructions} The inquiry form can carry over your preferences. Nothing has been sent.",["Estás consultando por {what} en {where}. {instructions} El formulario puede conservar tus preferencias. No se ha enviado nada.","Votre demande concerne {what} dans {where}. {instructions} Le formulaire peut reprendre vos préférences. Rien n’a été envoyé.","Você está consultando sobre {what} em {where}. {instructions} O formulário pode preencher suas preferências. Nada foi enviado.","你想咨询 {where} 的{what}。{instructions}咨询表可以带入你的选项。尚未发送任何信息。"]],
    ["Change property",["Cambiar de propiedad","Changer de résidence","Trocar de empreendimento","更换小区"]],
    ["Change bedrooms",["Cambiar número de dormitorios","Changer le nombre de chambres","Alterar número de quartos","更改卧室数量"]],
    ["Other questions",["Otras preguntas","Autres questions","Outras perguntas","其他问题"]],
    ["How many bedrooms are you looking for?",["¿Cuántos dormitorios buscas?","Combien de chambres recherchez-vous ?","Quantos quartos você procura?","你需要几间卧室？"]],
    ["How many bedrooms are you looking for at {property}?",["¿Cuántos dormitorios buscas en {property}?","Combien de chambres recherchez-vous à {property} ?","Quantos quartos você procura em {property}?","你想在 {property} 找几居室的房屋？"]],
    ["{beds} bedrooms",["{beds} dormitorios","{beds} chambres","{beds} quartos","{beds} 间卧室"]],
    ["Flexible",["Sin preferencia","Sans préférence","Sem preferência","不限"]],
    ["Which property are you interested in?",["¿Qué propiedad te interesa?","Quelle résidence vous intéresse ?","Qual empreendimento interessa a você?","你对哪个小区感兴趣？"]],
    ["Tours are by appointment.",["Las visitas son con cita previa.","Les visites se font sur rendez-vous.","As visitas são com hora marcada.","看房需要预约。"]],
    ["The leasing team confirms current availability.",["El equipo de alquiler confirma la disponibilidad actual.","L’équipe de location confirme les disponibilités actuelles.","A equipe de locação confirma a disponibilidade atual.","租赁团队负责确认当前空房情况。"]],
    ["Rent and fees depend on the home and lease.",["El alquiler y los cargos dependen de la vivienda y del contrato.","Le loyer et les frais varient selon le logement et le bail.","O aluguel e as taxas variam conforme o imóvel e o contrato.","租金和费用取决于所选房屋和租约。"]],
    ["Summerhill’s published plans have 2 or 3 bedrooms. Plaza East lists a 4-bedroom layout, but leasing must confirm availability.",["Los planos de Summerhill tienen 2 o 3 dormitorios. Plaza East muestra un plano de 4 dormitorios, pero el equipo de alquiler debe confirmar la disponibilidad.","Les plans de Summerhill présentent 2 ou 3 chambres. Plaza East affiche un plan de 4 chambres, mais l’équipe doit confirmer la disponibilité.","As plantas de Summerhill têm 2 ou 3 quartos. Plaza East lista uma planta de 4 quartos, mas a equipe precisa confirmar a disponibilidade.","Summerhill 公布的户型有 2 或 3 间卧室。Plaza East 列出了四居室户型，但需由租赁团队确认是否有空房。"]],
    ["Ask about Plaza East 4-bedroom",["Consultar por 4 dormitorios en Plaza East","Demander un 4 chambres à Plaza East","Consultar 4 quartos em Plaza East","咨询 Plaza East 四居室"]],
    ["Summerhill 2 bedrooms",["Summerhill: 2 dormitorios","Summerhill : 2 chambres","Summerhill: 2 quartos","Summerhill 两居室"]],
    ["Summerhill 3 bedrooms",["Summerhill: 3 dormitorios","Summerhill : 3 chambres","Summerhill: 3 quartos","Summerhill 三居室"]],
    ["Plaza East lists 2-, 3- and 4-bedroom layouts, including single-floor apartments and two-story townhouses. Each bedroom has a private bathroom. The leasing team can confirm a specific layout and availability.",["Plaza East publica planos de 2, 3 y 4 dormitorios, en apartamentos de un piso y casas adosadas de dos plantas. Cada dormitorio tiene baño privado. Consulta al equipo de alquiler por el plano y la disponibilidad de una vivienda concreta.","Plaza East affiche des plans de 2, 3 et 4 chambres, dont des appartements de plain-pied et des maisons de ville à deux niveaux. Chaque chambre a sa propre salle de bains. L’équipe peut confirmer le plan et la disponibilité d’un logement précis.","Plaza East lista plantas de 2, 3 e 4 quartos, com apartamentos de um andar e casas geminadas de dois andares. Cada quarto tem banheiro privativo. A equipe pode confirmar a planta e a disponibilidade de um imóvel específico.","Plaza East 公布了 2、3 和 4 居室户型，包括单层公寓和两层联排住宅。每间卧室均有独立浴室。租赁团队可确认具体户型及空房情况。"]],
    ["Summerhill lists 2- and 3-bedroom townhouses with bedrooms upstairs. The property page describes updated interiors, private decks and in-unit laundry. Ask leasing to confirm features and availability for a specific home.",["Summerhill publica casas adosadas de 2 y 3 dormitorios, con los dormitorios en la planta superior. La página describe interiores renovados, terrazas privadas y lavadora y secadora en la vivienda. Confirma las características y la disponibilidad con el equipo de alquiler.","Summerhill affiche des maisons de ville de 2 et 3 chambres, avec les chambres à l’étage. La page présente des intérieurs rénovés, des terrasses privées et un lave-linge et un sèche-linge dans le logement. Confirmez les équipements et les disponibilités auprès de l’équipe.","Summerhill lista casas geminadas de 2 e 3 quartos, com quartos no andar de cima. A página descreve interiores reformados, decks privativos e máquina de lavar e secadora no imóvel. Confirme com a equipe as características e a disponibilidade.","Summerhill 公布了 2 和 3 居室的联排住宅，卧室在楼上。房源页面介绍了翻新的室内空间、私人露台以及房内洗衣和烘干设备。请向租赁团队确认具体设施和空房情况。"]],
    ["Compare published floor plans for both properties. Plaza East lists 2–4 bedrooms; Summerhill lists 2–3 bedrooms. Floor plans aren’t a live availability list.",["Compara los planos publicados de ambas propiedades. Plaza East tiene planos de 2 a 4 dormitorios; Summerhill, de 2 o 3 dormitorios. Los planos no indican la disponibilidad en tiempo real.","Comparez les plans publiés pour les deux résidences. Plaza East affiche de 2 à 4 chambres et Summerhill de 2 à 3 chambres. Les plans ne reflètent pas la disponibilité en temps réel.","Compare as plantas dos dois empreendimentos. Plaza East lista de 2 a 4 quartos; Summerhill, de 2 a 3 quartos. As plantas não mostram a disponibilidade em tempo real.","你可以比较两个小区公布的户型。Plaza East 有 2 至 4 居室，Summerhill 有 2 至 3 居室。户型图不代表实时空房。"]],
    ["The leasing address is 222 Summerhill Drive, Ithaca, NY 14850. Both properties are in the East Hill area near Cornell and East Hill Plaza.",["La oficina de alquiler está en 222 Summerhill Drive, Ithaca, NY 14850. Ambas propiedades están en East Hill, cerca de Cornell y de East Hill Plaza.","L’adresse de l’équipe de location est 222 Summerhill Drive, Ithaca, NY 14850. Les deux résidences sont à East Hill, près de Cornell et d’East Hill Plaza.","O endereço da equipe de locação é 222 Summerhill Drive, Ithaca, NY 14850. Ambos os empreendimentos ficam em East Hill, perto de Cornell e East Hill Plaza.","租赁办公室地址：222 Summerhill Drive, Ithaca, NY 14850。两个小区都位于 East Hill，靠近康奈尔大学和 East Hill Plaza。"]],
    ["Explore the neighborhood",["Explorar el barrio","Découvrir le quartier","Conhecer o bairro","了解周边"]],
    ["You can view available 3D tours online, or ask the leasing team to arrange an in-person visit.",["Puedes ver los recorridos en 3D publicados o pedir al equipo de alquiler que organice una visita presencial.","Vous pouvez consulter les visites 3D disponibles ou demander à l’équipe d’organiser une visite sur place.","Você pode ver os tours em 3D disponíveis ou pedir à equipe para marcar uma visita presencial.","你可以在线查看已发布的 3D 导览，也可以请租赁团队安排现场看房。"]],
    ["Request an in-person tour",["Solicitar una visita presencial","Demander une visite sur place","Solicitar uma visita presencial","申请现场看房"]],
    ["See available 3D tours",["Ver recorridos en 3D","Voir les visites 3D","Ver tours em 3D","查看 3D 导览"]],
    ["Here are a few basics to help you compare homes. Ask leasing to confirm the terms for your specific home.",["Aquí tienes información útil para comparar viviendas. Pide al equipo de alquiler que confirme las condiciones de la vivienda que te interesa.","Voici quelques informations pour comparer les logements. Demandez à l’équipe de confirmer les conditions de celui qui vous intéresse.","Estas são algumas informações para comparar imóveis. Peça à equipe para confirmar as condições do imóvel de seu interesse.","以下信息可以帮助你比较房屋。具体租赁条款请向租赁团队确认。"]],
    ["More leasing basics",["Más preguntas de alquiler","Autres questions sur la location","Mais dúvidas sobre locação","更多租赁问题"]],
    ["Contact leasing to confirm current rules about pets, utilities, parking, deposits or lease lengths before making plans.",["Antes de hacer planes, pregunta al equipo de alquiler por las normas sobre mascotas, suministros, aparcamiento, depósitos y duración del contrato.","Avant de prendre une décision, vérifiez les règles sur les animaux, les charges, le stationnement, les dépôts et la durée du bail auprès de l’équipe de location.","Antes de fazer planos, confirme com a equipe as regras sobre animais, contas, estacionamento, depósitos e duração do contrato.","在做决定前，请向租赁团队确认宠物、水电等费用、停车、押金和租期方面的最新规定。"]],
    ["The published plans show 2–4 bedrooms at Plaza East and 2–3 at Summerhill. Ask leasing if you need a different arrangement.",["Los planos publicados muestran de 2 a 4 dormitorios en Plaza East y 2 o 3 en Summerhill. Consulta al equipo de alquiler si necesitas otra configuración.","Les plans publiés montrent de 2 à 4 chambres à Plaza East et de 2 à 3 à Summerhill. Consultez l’équipe si vous recherchez une autre configuration.","As plantas mostram de 2 a 4 quartos em Plaza East e de 2 a 3 em Summerhill. Consulte a equipe se precisar de outra configuração.","公布的户型中，Plaza East 有 2 至 4 居室，Summerhill 有 2 至 3 居室。如需其他配置，请联系租赁团队。"]],
    ["You’re welcome.",["De nada.","Je vous en prie.","De nada.","不客气。"]],
    ["I don’t have a confirmed answer to that. Try a question below, or ask the leasing team directly.",["No tengo una respuesta confirmada. Prueba una pregunta de abajo o contacta directamente con el equipo de alquiler.","Je n’ai pas de réponse confirmée. Essayez l’une des questions ci-dessous ou contactez directement l’équipe de location.","Não tenho uma resposta confirmada. Escolha uma pergunta abaixo ou fale diretamente com a equipe de locação.","我没有已确认的答案。你可以试试下方的问题，或直接联系租赁团队。"]],
    ["Leasing questions",["Preguntas de alquiler","Questions sur la location","Dúvidas sobre locação","租房咨询"]],
    ["Leasing guide",["Guía de alquiler","Guide de location","Guia de locação","租房指南"]],
    ["Close",["Cerrar","Fermer","Fechar","关闭"]],
    ["Conversation",["Conversación","Conversation","Conversa","对话"]],
    ["Suggested questions",["Preguntas sugeridas","Questions suggérées","Perguntas sugeridas","推荐问题"]],
    ["Your leasing question",["Tu pregunta sobre el alquiler","Votre question sur la location","Sua dúvida sobre locação","你的租房问题"]],
    ["Ask a leasing question",["Escribe una pregunta","Posez une question","Digite uma pergunta","请输入问题"]],
    ["Send",["Enviar","Envoyer","Enviar","发送"]],
    ["Ask leasing guide",["Preguntar a la guía de alquiler","Interroger le guide de location","Perguntar ao guia de locação","向租房指南提问"]],
    ["This guide doesn’t message leasing. Please don’t enter personal details.",["Esta guía no envía mensajes al equipo de alquiler. No introduzcas datos personales.","Ce guide n’envoie pas de message à l’équipe de location. Ne saisissez pas de données personnelles.","Este guia não envia mensagens à equipe de locação. Não informe dados pessoais.","本指南不会向租赁团队发送消息。请勿输入个人信息。"]],
    ["Start over",["Empezar de nuevo","Recommencer","Recomeçar","重新开始"]],
    ["See this floor plan",["Ver este plano","Voir ce plan","Ver esta planta","查看此户型"]],
    ["Open the 3D walkthrough",["Abrir la visita 3D","Ouvrir la visite 3D","Abrir a visita 3D","打开 3D 看房"]],
    ["Ask for photos of the available home",["Pedir fotos de la vivienda disponible","Demander des photos du logement disponible","Pedir fotos do imóvel disponível","索取实际可租房源的照片"]],
    ["This is the published layout and a representative 3D walkthrough. Ask leasing for photos of the exact home available for your dates.",["Este es el plano publicado y una visita 3D representativa. Pide al equipo fotos de la vivienda exacta disponible para tus fechas.","Voici le plan publié et une visite 3D représentative. Demandez à l’équipe des photos du logement exact disponible à vos dates.","Esta é a planta publicada e uma visita 3D representativa. Peça à equipe fotos do imóvel exato disponível para suas datas.","这里有公布的户型和代表性 3D 导览。请向租赁团队索取符合你入住日期的实际房源照片。"]],
    ["Here is the layout listing. We don’t have a verified 3D walkthrough for this layout. Ask leasing for images of the actual home.",["Aquí está la ficha del plano. No tenemos una visita 3D verificada para esta distribución. Pide al equipo fotos de la vivienda exacta.","Voici la fiche du plan. Nous n’avons pas de visite 3D vérifiée pour cet agencement. Demandez à l’équipe des images du logement exact.","Aqui está a ficha da planta. Não temos uma visita 3D verificada para esta configuração. Peça à equipe imagens do imóvel exato.","这是该户型的信息。目前没有经核实的 3D 导览，请向租赁团队索取实际房源照片。"]],
    ["Layout details",["Detalles del plano","Détails du plan","Detalhes da planta","户型详情"]],
    ["You",["Tú","Vous","Você","你"]],
    ["Please share contact details only on the leasing inquiry form. Nothing was sent.",["Comparte tus datos de contacto solo en el formulario de consulta. No se ha enviado nada.","Indiquez vos coordonnées uniquement dans le formulaire de demande. Rien n’a été envoyé.","Compartilhe seus dados de contato apenas no formulário de consulta. Nada foi enviado.","请只在租房咨询表中填写联系方式。尚未发送任何信息。"]]
  ]);
  function createGuide(language='en') {
  const lang=languageOf(language);
  const column=['es','fr','pt','zh'].indexOf(lang);
  const t=(phrase,values={})=>(translations.get(phrase)?.[column] ?? phrase).replace(/\{(\w+)\}/g,(match,key)=>Object.hasOwn(values,key)?values[key]:match);
  const localized='./'+lang+'.html';
  const go=(original,anchor)=>lang==='en'?original:localized+'#'+anchor;
  const properties = {
    'Plaza East': {href:'./plaza-east.html', beds:['2','3','4'], detail:'Plaza East lists 2-, 3- and 4-bedroom layouts, including single-floor apartments and two-story townhouses. Each bedroom has a private bathroom. The leasing team can confirm a specific layout and availability.'},
    Summerhill: {href:'./summerhill.html', beds:['2','3'], detail:'Summerhill lists 2- and 3-bedroom townhouses with bedrooms upstairs. The property page describes updated interiors, private decks and in-unit laundry. Ask leasing to confirm features and availability for a specific home.'}
  };
  const topics = [
    ['compare','Compare properties'],
    ['availability','Check availability'],
    ['tour','Request a tour'],
    ['layouts','See floor plans'],
    ['prices','Ask about rent'],
    ['basics','Leasing basics'],
    ['location','Location and contact']
  ];
  const link = (label, href) => ({label:t(label),href});
  const answer = (text, options = [], links = []) => ({text:t(text),options:options.map(([id,label])=>[id,t(label)]),links});
  const newState = (preferred = '') => ({property: Object.hasOwn(properties,preferred) ? preferred : '', beds:'', intent:'', stage:''});
  const normalize = value => String(value).normalize('NFKC').toLowerCase().normalize('NFD').replace(/(?<=\p{Script=Latin})\p{M}+/gu,'').replace(/[‘’]/g,"'").replace(/[^\p{L}\p{N}']+/gu,' ').trim().slice(0,300);
  const alias = /\bsummer\s*hill\b/;
  const plaza = /\b(?:plaza\s*east|east\s*plaza)\b/;
  const plans = [
    link('Plaza East floor plans',go('./plaza-east.html#floorplans','layouts')),
    link('Summerhill floor plans',go('./summerhill.html#floorplans','layouts'))
  ];
  const contacts = [
    link('Email leasing','mailto:rentals@ithacahome.com'),
    link('Call (607) 379-6001','tel:+16073796001')
  ];
  function inquiryUrl(property, beds, intent) {
    const params = new URLSearchParams();
    if (['Plaza East','Summerhill','Either'].includes(property)) params.set('property',property);
    if (['2','3','4'].includes(beds) && !(property === 'Summerhill' && beds === '4')) params.set('bedrooms',beds);
    if (['availability','tour','prices','leasing'].includes(intent)) params.set('intent',intent);
    const query=params.toString();
    return (lang==='en'?'./contact.html':localized)+(query ? '?'+query : '')+'#inquiry-form';
  }
  // Each model is listed by the property on Apartments.com; never infer the exact available unit.
  const layoutMedia = {
    'Plaza East': {'2:2':['plaza-2-2-apt','apartment'], '2:2.5':['plaza-2-25-town','townhouse'], '3:3':['plaza-3-3-apt','apartment'], '3:3.5':['plaza-3-35-town','townhouse'], '3:4.5':['plaza-45-guest','residence','qbJvMthwVkM','4'], '4:4.5':['plaza-45-guest','residence','qbJvMthwVkM']},
    Summerhill: {'2:1.5':['summer-2-15','townhouse'], '2:2.5':['summer-2-25','townhouse','phpwSWAjZrc'], '3:2':['summer-3-2','townhouse'], '3:2.5':['summer-3-25','townhouse','4J8H72Tqgez'], '3:3.5':['summer-3-35','townhouse','BFm3xTciFon']}
  };
  function readBaths(value) {
    const raw=String(value).normalize('NFKC').toLowerCase().slice(0,300).replace(/([1234])\s*1\s*[⁄/]\s*2/g,'$1.5');
    const unit='(?:bath(?:room)?s?\\b|ba\\b|banos?\\b|banheiros?\\b|salles? (?:de |d[’\']?)?bains?\\b|卫生间|卫浴|浴室|卫)';
    const m=raw.normalize('NFD').replace(/\p{M}+/gu,'').match(new RegExp('([1-4](?:[.,]5)?)\\s*[- ]?\\s*'+unit));
    return m?.[1].replace(',','.') || '';
  }
  function showExactLayout(s,property,bed,baths) {
    const data=layoutMedia[property]?.[bed+':'+baths];
    if (!data) return null;
    const [id,kind,model,inquiryBeds=bed]=data;
    selectProperty(s,property);s.beds=inquiryBeds;s.stage='';
    const href=go(properties[property].href+'#'+id,id);
    const query=new URLSearchParams({property,bedrooms:inquiryBeds,layout:kind+'-'+baths,intent:'photos'});
    const inquiry=(lang==='en'?'./contact.html':localized)+'?'+query+'#inquiry-form';
    return answer(model?'This is the published layout and a representative 3D walkthrough. Ask leasing for photos of the exact home available for your dates.':'Here is the layout listing. We don’t have a verified 3D walkthrough for this layout. Ask leasing for images of the actual home.',[['tour','Request an in-person tour'],['topics','Other questions']],[
      link(id==='summer-3-2'?'Layout details':'See this floor plan',href),
      ...(model?[link('Open the 3D walkthrough','https://my.matterport.com/show/?m='+model)]:[]),
      link('Ask for photos of the available home',inquiry)
    ]);
  }
  const contact = (s,label='Open leasing inquiry') => link(label,inquiryUrl(s.property,s.beds,s.intent));
  const basicTopics = [
    ['furnished','Are homes furnished?'],
    ['terms','How long are leases?'],
    ['internet','Are internet and cable included?'],
    ['pets','Can I bring a pet?'],
    ['sublet','Can I sublet?']
  ];
  const basicAnswers = {
    furnished:'Homes are generally unfurnished, even though some gallery photos show furniture. Confirm what’s included in your specific home with leasing.',
    terms:'Leases are typically one year. Ask leasing whether a shorter term is offered for the home you’re considering.',
    internet:'Spectrum internet and cable are listed. Ask leasing whether they’re included for your home and whether any fees apply.',
    pets:'Pets are permitted with conditions. Ask leasing to confirm the current rules and whether they apply to your home and pet.',
    sublet:'Subletting requires approval from management and from your roommates, if applicable. Ask leasing how to request approval before making arrangements.'
  };
  function propertyChoices() {
    return [['property-plaza','Plaza East'],['property-summer','Summerhill'],['property-either','Either property']];
  }
  function welcome(preferred) {
    return answer(preferred ? t('Looking at {property}? I can help with layouts, common leasing questions or requesting a tour.',{property:preferred}) :
      'Ask about Plaza East or Summerhill, compare layouts, or get help contacting the leasing team.',topics);
  }
  function compare() {
    return answer('Plaza East lists 2–4 bedrooms across apartments and townhouses, with a private bathroom for each bedroom. Summerhill lists 2–3 bedroom, two-story townhouses. These are published layouts, not current vacancies.',
      [['about-plaza','About Plaza East'],['about-summer','About Summerhill'],['availability','Ask about availability'],['tour','Request a tour']],
      [link(t('Explore {property}',{property:'Plaza East'}),go(properties['Plaza East'].href,'plaza-east')),link(t('Explore {property}',{property:'Summerhill'}),go(properties.Summerhill.href,'summerhill'))]);
  }
  function selectProperty(state, property) {
    state.property = property;
    if (property === 'Summerhill' && state.beds === '4') state.beds = '';
  }
  function handoff(s) {
    const where = s.property === 'Either' ? t('either property') : s.property;
    const what = s.beds ? t('a {beds}-bedroom home',{beds:s.beds}) : t('a home with a flexible bedroom count');
    const instructions = {
      tour:'Tours are by appointment. Leasing can check options and confirm a time. This chat doesn’t schedule a visit.',
      availability:'Leasing can confirm which homes are available and when. This chat doesn’t have live availability.',
      prices:'Leasing can confirm current rent, fees and lease terms for a specific home. This chat doesn’t quote prices.',
      leasing:'Leasing can explain the application process and next steps. This chat doesn’t take reservations or applications.'
    };
    const note = s.property !== 'Summerhill' && s.beds === '4' ? ' '+t('Ask leasing to confirm the published four-bedroom layout and its room setup.') : '';
    s.stage = 'handoff';
    return answer(t('You’re asking about {what} at {where}. {instructions} The inquiry form can carry over your preferences. Nothing has been sent.',{what,where,instructions:t(instructions[s.intent] || instructions.leasing)+note}),
      [['change-property','Change property'],['change-beds','Change bedrooms'],['topics','Other questions']],
      [contact(s, s.intent==='tour' ? 'Open tour inquiry' : 'Open leasing inquiry'),...contacts]);
  }
  function askBedrooms(s) {
    s.stage = 'beds';
    const beds = properties[s.property]?.beds || ['2','3','4'];
    return answer(s.property && s.property!=='Either' ? t('How many bedrooms are you looking for at {property}?',{property:s.property}) : t('How many bedrooms are you looking for?'),
      [...beds.map(b => ['beds-'+b, t('{beds} bedrooms',{beds:b})]),['beds-flexible','Flexible'],['change-property','Change property']]);
  }
  function askProperty(s, message) {
    s.stage = 'property';
    return answer((message ? t(message)+' ' : '')+t('Which property are you interested in?'),propertyChoices());
  }
  function start(s,intent,property='',bed='') {
    s.intent = intent;
    if (property) selectProperty(s,property);
    if (s.property === 'Summerhill' && bed === '4') {
      s.beds = '';
      s.stage = 'beds';
      return answer('Summerhill’s published plans have 2 or 3 bedrooms. Plaza East lists a 4-bedroom layout, but leasing must confirm availability.',
        [['plaza-four','Ask about Plaza East 4-bedroom'],['beds-2','Summerhill 2 bedrooms'],['beds-3','Summerhill 3 bedrooms'],['change-property','Change property']]);
    }
    if (bed) s.beds = bed;
    if (!s.property) {
      const msg = intent === 'tour' ? 'Tours are by appointment.' : intent === 'availability' ? 'The leasing team confirms current availability.' : intent === 'prices' ? 'Rent and fees depend on the home and lease.' : '';
      return askProperty(s,msg);
    }
    if (s.beds) return handoff(s);
    return askBedrooms(s);
  }
  function details(s,key) {
    selectProperty(s,key);
    s.stage = '';
    const data = properties[key];
    return answer(data.detail,[['availability','Ask about availability'],['tour','Request a tour'],['compare','Compare properties']],
      [link(t('Explore {property}',{property:key}),go(data.href,key==='Summerhill'?'summerhill':'plaza-east')),link('See floor plans',go(data.href+'#floorplans','layouts'))]);
  }
  function choose(s,id) {
    if (['tour','availability','prices','leasing'].includes(id)) return start(s,id);
    if (id==='compare') {s.stage='';return compare();}
    if (id==='about-plaza') return details(s,'Plaza East');
    if (id==='about-summer') return details(s,'Summerhill');
    if (id==='change-property') {s.beds='';return askProperty(s);}
    if (id==='change-beds' && s.property) return askBedrooms(s);
    if (id==='plaza-four') {selectProperty(s,'Plaza East');s.beds='4';return handoff(s);}
    if (id==='layouts') {
      s.stage='';
      return answer('Compare published floor plans for both properties. Plaza East lists 2–4 bedrooms; Summerhill lists 2–3 bedrooms. Floor plans aren’t a live availability list.',[['availability','Check availability'],['tour','Request a tour'],['compare','Compare properties']],plans);
    }
    if (id==='location') {
      s.stage='';
      return answer('The leasing address is 222 Summerhill Drive, Ithaca, NY 14850. Both properties are in the East Hill area near Cornell and East Hill Plaza.',[['tour','Request a tour'],['topics','Other questions']],
        [link('Explore the neighborhood',go('./neighborhood.html','neighborhood')),...contacts]);
    }
    if (id==='virtual') {
      s.stage='';
      return answer('You can view available 3D tours online, or ask the leasing team to arrange an in-person visit.',[['tour','Request an in-person tour'],['topics','Other questions']],
        [link('See available 3D tours',go('./index.html#virtual-tours','virtual-tours'))]);
    }
    if (id==='basics') {
      s.stage='';
      return answer('Here are a few basics to help you compare homes. Ask leasing to confirm the terms for your specific home.',[...basicTopics,['topics','Other questions']]);
    }
    if (Object.hasOwn(basicAnswers,id)) {
      s.stage='';
      return answer(basicAnswers[id],[['basics','More leasing basics'],['availability','Ask about availability']],[contact(s),...contacts]);
    }
    if (id==='policies') {
      s.stage='';
      return answer('Contact leasing to confirm current rules about pets, utilities, parking, deposits or lease lengths before making plans.',[['availability','Check availability'],['topics','Other questions']],
        [contact(s),...contacts]);
    }
    if (id==='topics') {s.stage='';s.intent='';return welcome('');}
    if (id.startsWith('property-')) {
      const property=({'property-plaza':'Plaza East','property-summer':'Summerhill','property-either':'Either'})[id];
      if (property) return start(s,s.intent||'availability',property,s.beds);
    }
    if (id.startsWith('beds-') && s.property) {
      const bed=id.slice(5);
      if (bed==='flexible') {s.beds='';return handoff(s);}
      if (['2','3','4'].includes(bed)) return start(s,s.intent||'availability',s.property,bed);
    }
    return welcome('');
  }
  // Matched against accent-folded text. Simplified Chinese uses substrings instead of word boundaries.
  const localizedWords = {
    es:{price:'precio|precios|renta|coste|costo|cuanto cuesta|cuanto vale|alquiler mensual|cuotas|tarifas',
        available:'disponib(?:le|les|ilidad)|libre|libres|definir mudanza|mudarme|mudanza|vacantes|hay apartamentos',
        tour:'visitas?|visitar|recorridos?|cita|ver (?:el apartamento|la vivienda)|mostrar',
        booking:'solicitud|solicitar alquiler|postular|reservar|reserva|arrendar|alquilar',
        compare:'comparar|comparacion|diferencias?|versus',virtual:'virtual|3d',
        furnished:'amueblad[oa]s?|sin muebles|muebles|mobiliario',
        terms:'duracion|cuanto dura|cuanto duran|meses de contrato|contrato corto|plazo|corta estancia|un ano',
        internet:'internet|wifi|wi fi|cable|spectrum',pets:'mascotas?|perros?|gatos?|animales',
        sublet:'subarrend[a-z]*|subalquil[a-z]*', policies:'servicios|suministros|aparcamiento|estacionamiento|depositos?|fianza|normas|politica|credito|ingresos',
        layouts:'planos?|distribucion|dormitorios?|habitaciones?|recamaras?',
        location:'donde|direccion|ubicacion|cornell|barrio|vecindario|transporte|autobus|mapa|telefono|llamar|correo|contac[a-z]*',
        either:'cualquiera|ambas|ambos|no se|sin preferencia|me da igual|indiferente|no importa',
        basics:'informacion general|preguntas frecuentes|informacion sobre el alquiler',
        hello:/^(?:hola|ayuda|empezar de nuevo|menu)$/, thanks:/^(?:gracias|muchas gracias)$/},
    fr:{price:'prix|loyer|loyers|cout|combien coute|combien est|frais|tarif',
        available:'disponib(?:le|les|ilite|ilites)|libre|libres|dispo|emmenag[a-z]*|vacants?',
        tour:'visites?|visiter|rendez vous|voir (?:le logement|un appartement)|tour',
        booking:'reservation|reserver|candidature|dossier|demande de location|louer',
        compare:'compar[a-z]*|differen[a-z]*|versus',virtual:'virtuel(?:le|les|s)?|3d',
        furnished:'meubl[a-z]*|mobilier', terms:'duree|combien de temps|combien de mois|bail court|a court terme|baux|longueur du bail',
        internet:'internet|wifi|wi fi|cable|spectrum', pets:'animaux|animal|chiens?|chats?',
        sublet:'sous lou[a-z]*|sous location', policies:'charges|stationnement|parking|depot|caution|regles|reglement|credit|revenu',
        layouts:'plans?|chambres?|configuration',
        location:'ou (?:est|sont|se trouve)|adresse|emplacement|cornell|quartier|transport|bus|courriel|telephone|appeler|contac[a-z]*',
        either:"les deux|l'une ou l'autre|l'un ou l'autre|n'importe|peu importe|sans preference|aucune preference|je ne sais pas",
        basics:'questions frequentes|informations sur la location',hello:/^(?:bonjour|salut|aide|recommencer|menu)$/,thanks:/^(?:merci|merci beaucoup)$/},
    pt:{price:'preco|precos|valor|quanto custa|quanto e|aluguel mensal|locacao mensal|taxas?',
        available:'disponib(?:ilidade|ilidades)|disponive(?:l|is)|vaga|vago|vazios?|mudar|mudanca|tem apartamentos',
        tour:'visita|visitas|visitar|agendar|marcar|ver (?:o apartamento|o imovel)|tour',
        booking:'reserv[a-z]*|solicita[a-z]*|alugar|locar|candidatura',
        compare:'compar[a-z]*|diferenc[a-z]*|versus',virtual:'virtual|3d',
        furnished:'mobiliad[oa]s?|mobilia|moveis',terms:'duracao|prazo|quanto tempo|contrato curto|temporada|um ano',
        internet:'internet|wifi|wi fi|cabo|spectrum',pets:'pets?|animais|animal|caes|cachorr[a-z]*|gat[a-z]*',
        sublet:'subloc[a-z]*|subalug[a-z]*',policies:'contas|estacionamento|garagem|depositos?|caucao|regras|politica|renda|credito',
        layouts:'plantas?|quartos?|disposicao',
        location:'onde|endereco|localizacao|cornell|bairro|transporte|onibus|email|e mail|telefone|ligar|conta[ct][a-z]*',
        either:'qualquer um|ambos|os dois|tanto faz|sem preferencia|nao sei|qualquer',
        basics:'perguntas frequentes|informacoes sobre a locacao',hello:/^(?:ola|oi|ajuda|recomecar|menu)$/,thanks:/^(?:obrigado|obrigada|valeu|muito obrigado)$/},
    zh:{price:'租金|价格|多少钱|费用|收费|月租|房租',
        available:'空房|有房|可租|空置|房源|入住|有没有房|还有房', tour:'看房|参观|带看|导览|预约|实地',
        booking:'申请|预订|订房|租房|租公寓|租一套', compare:'比较|对比|区别|不同',virtual:'虚拟|线上|在线|3d',
        furnished:'家具|带家具|配家具',terms:'租期|租多久|短租|租约多久|租赁期限|合同期限|一年',
        internet:'网络|宽带|有线电视|上网|wifi|spectrum', pets:'宠物|带猫|养猫|带狗|养狗',
        sublet:'转租|分租',policies:'停车|押金|水费|电费|水电|规定|政策|信用|收入',
        layouts:'户型|平面图|布局|几居|几室|几间卧室',
        location:'在哪|地址|位置|康奈尔|周边|邻里|公交|交通|邮件|邮箱|电话|联系|线路',
        either:'都可以|均可|不限|任意|没有偏好|没偏好|随便|无所谓|不确定|都行',
        basics:'常见问题|租赁基本信息',hello:/^(?:你好|您好|帮助|重新开始)$/,thanks:/^(?:谢谢|多谢|非常感谢)$/}
  };
  const numberValue={one:'1',two:'2',three:'3',four:'4',five:'5',uno:'1',una:'1',dos:'2',tres:'3',cuatro:'4',cinco:'5',
    un:'1',une:'1',deux:'2',trois:'3',quatre:'4',cinq:'5',um:'1',uma:'1',dois:'2',duas:'2',quatro:'4',
    一:'1',二:'2',两:'2',三:'3',四:'4',五:'5'};
  const bedSuffix={es:'dormitorios?|habitaciones?|recamaras?|cuartos?',fr:'chambres?',pt:'quartos?|dormitorios?',zh:'居室|居|间卧室|卧室|室|房'};
  function recognizes(key, q, english) {
    if (english?.test(q)) return true;
    const words=localizedWords[lang]?.[key];
    return typeof words==='string'
      ? (lang==='zh' ? new RegExp(words) : new RegExp('(?:^|[^a-z0-9])(?:'+words+')(?:$|[^a-z0-9])')).test(q)
      : words?.test(q) || false;
  }
  function readBeds(q,inBedStage) {
    const words='\\d+|'+Object.keys(numberValue).join('|');
    const m=q.match(new RegExp('\\b('+words+')\\s*(?:bed(?:room)?s?|br)\\b')) ||
      (bedSuffix[lang] ? q.match(new RegExp((lang==='zh'?'':'\\b')+'('+words+')\\s*(?:'+bedSuffix[lang]+')'+(lang==='zh'?'':'\\b'))) : null) ||
      (inBedStage ? q.match(new RegExp('^('+words+')$')) : null);
    return m ? numberValue[m[1]]||m[1] : '';
  }
  function interpret(s,value) {
    const q=normalize(value);
    if (!q) return welcome(s.property);
    const isPlaza=plaza.test(q), isSummer=alias.test(q);
    const either=recognizes('either',q,/\b(?:either|both|not sure|no preference)\b/);
    const property=isPlaza&&isSummer?'Either':isPlaza?'Plaza East':isSummer?'Summerhill':either && s.stage==='property'?'Either':'';
    const bed=readBeds(q,s.stage==='beds');
    const is=(key,english)=>recognizes(key,q,english);
    const price=is('price',/\b(?:price|prices|pricing|cost|rent|rental rate|monthly rate|how much|fees?)\b/);
    const availability=is('available',/\b(?:available|availability|vacanc(?:y|ies)|openings?|move in|movein|vacant|any units|any apartments)\b/);
    const tours=is('tour',/\b(?:tour|tours|visit|visiting|showing|appointment|viewing|walk through|see a unit)\b/);
    const booking=is('booking',/\b(?:apply|application|book|booking|reserve|reservation|lease|rent an apartment|rent a townhouse)\b/);
    const compareRequested=is('compare',/\b(?:compare|difference|versus|vs)\b/);
    const asksForMedia=/\b(?:photos?|pictures?|images?|videos?|imagenes|fotos?|fotografias?|imagens|visite 3d|visita 3d|3d|virtual|floor plans?|planos?|planta|plans?)\b|照片|图片|视频|户型图|平面图|线上|在线|虚拟/.test(q);
    const baths=readBaths(value);
    if (asksForMedia && bed && baths) {
      const exact=showExactLayout(s,property||s.property,bed,baths);
      if(exact)return exact;
    }
    if (is('virtual',/\b(?:virtual|3d)\b/) && (tours || /3d/i.test(q))) return choose(s,'virtual');
    if (bed && !['2','3','4'].includes(bed)) {
      return answer('The published plans show 2–4 bedrooms at Plaza East and 2–3 at Summerhill. Ask leasing if you need a different arrangement.',
        [['layouts','See floor plans'],['topics','Other questions']],[contact(s),...contacts]);
    }
    if (is('sublet',/\b(?:sublet|sublets|subletting|sublease|subleasing)\b/)) return choose(s,'sublet');
    if (is('furnished',/\b(?:furnish|furnished|unfurnished|furniture)\b/)) return choose(s,'furnished');
    if (is('internet',/\b(?:internet|wifi|wi fi|cable|spectrum)\b/)) return choose(s,'internet');
    if (is('terms',/\b(?:lease length|lengths of leases|lease terms?|short term|shorter lease|long are leases|long is the lease|year lease|month leases?|months lease)\b/)) return choose(s,'terms');
    if (is('pets',/\b(?:pet|pets|cat|cats|dog|dogs)\b/)) return choose(s,'pets');
    if (compareRequested) return choose(s,'compare');
    if (tours || availability || price || booking) return start(s,tours?'tour':availability?'availability':price?'prices':'leasing',property,bed);
    if (isPlaza && isSummer) return choose(s,'compare');
    if (is('policies',/\b(?:utilities|parking|deposit|deposits|income|credit|policies|policy|rules)\b/)) return choose(s,'policies');
    if (property && s.stage==='property') return choose(s,({'Plaza East':'property-plaza',Summerhill:'property-summer',Either:'property-either'})[property]);
    if (s.stage==='beds' && (either || /^(?:flexible|either|any|not sure|no preference|doesn'?t matter)$/.test(q))) return choose(s,'beds-flexible');
    if (bed) return start(s,s.intent||'availability',property,bed);
    if (is('layouts',/\b(?:floor plan|floor plans|layouts?|bedrooms)\b/)) return choose(s,'layouts');
    if (is('location',/\b(?:where|address|location|cornell|neighborhood|transit|bus|directions|email|phone|contact|call)\b/)) return choose(s,'location');
    if (isPlaza || isSummer) return details(s,isPlaza?'Plaza East':'Summerhill');
    if (is('basics')) return choose(s,'basics');
    if (is('hello',/^(?:hi|hello|hey|help|start over|menu)$/)) return choose(s,'topics');
    if (is('thanks',/^(?:thanks|thank you|thankyou)[!. ]*$/)) return answer('You’re welcome.',topics);
    return answer('I don’t have a confirmed answer to that. Try a question below, or ask the leasing team directly.',topics,[contact(s),...contacts]);
  }

  return {newState,choose,interpret,inquiryUrl,welcome,t,answer,contact,topics};
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports={...createGuide('en'),createGuide,languageOf};
  }
  if (!global.document) return;
  const document=global.document;
  if (!document.body || typeof global.HTMLDialogElement?.prototype?.showModal !== 'function' || document.querySelector('.ihc-launch')) return;
  const {newState,choose,interpret,welcome,t,answer,contact,topics}=createGuide(document.documentElement.lang);

  const create=(tag,className,text)=>{
    const element=document.createElement(tag);
    if (className) element.className=className;
    if (text) element.textContent=text;
    return element;
  };
  const btn=(text,className)=>{
    const element=create('button',className,text);element.type='button';return element;
  };
  const a=(label,href)=>{
    const element=create('a','ihc-link',label);element.href=href;return element;
  };
  const icon=()=>{
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('fill','none');svg.setAttribute('aria-hidden','true');
    const path=document.createElementNS(svg.namespaceURI,'path');
    path.setAttribute('d','M5 4.75h14a2.25 2.25 0 0 1 2.25 2.25v8A2.25 2.25 0 0 1 19 17.25H9L3 20.5V7A2.25 2.25 0 0 1 5 4.75ZM7.75 9.5h8.5m-8.5 3.5h6');
    path.setAttribute('stroke','currentColor');path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');path.setAttribute('stroke-width','1.55');
    svg.append(path);return svg;
  };
  const launch=btn(t('Leasing questions'),'ihc-launch');
  launch.prepend(icon());launch.setAttribute('aria-haspopup','dialog');launch.setAttribute('aria-controls','ithaca-leasing-guide');launch.setAttribute('aria-expanded','false');
  const dialog=create('dialog','ihc-dialog');
  dialog.id='ithaca-leasing-guide';dialog.setAttribute('aria-labelledby','ihc-title');dialog.setAttribute('aria-describedby','ihc-subtitle');
  const panel=create('div','ihc-panel');
  const header=create('header','ihc-head');
  const headingGroup=create('div','ihc-head-copy');
  const title=create('h2','ihc-title',t('Leasing guide'));title.id='ihc-title';title.tabIndex=-1;
  const sub=create('p','ihc-subtitle','Plaza East · Summerhill');sub.id='ihc-subtitle';
  headingGroup.append(create('span','ihc-kicker','ITHACAHOME'),title,sub);
  const close=btn(t('Close'),'ihc-close');header.append(headingGroup,close);
  const scroller=create('div','ihc-scroll');
  const transcript=create('div','ihc-transcript');
  transcript.setAttribute('role','log');transcript.setAttribute('aria-label',t('Conversation'));transcript.setAttribute('aria-live','polite');transcript.setAttribute('aria-relevant','additions');
  const quick=create('div','ihc-options');quick.setAttribute('role','group');quick.setAttribute('aria-label',t('Suggested questions'));
  scroller.append(transcript,quick);
  const footer=create('div','ihc-footer');
  const label=create('label','ihc-label',t('Your leasing question'));label.htmlFor='ihc-question';
  const form=create('form','ihc-form');
  const input=create('input','ihc-input');input.id='ihc-question';input.type='text';input.maxLength=240;input.autocomplete='off';input.placeholder=t('Ask a leasing question');input.setAttribute('aria-describedby','ihc-note');
  const submit=btn(t('Send'),'ihc-send');submit.type='submit';submit.setAttribute('aria-label',t('Ask leasing guide'));
  form.append(input,submit);
  const meta=create('div','ihc-meta');
  const note=create('p','ihc-note',t('This guide doesn’t message leasing. Please don’t enter personal details.'));note.id='ihc-note';
  const reset=btn(t('Start over'),'ihc-reset');meta.append(note,reset);
  footer.append(label,form,meta);
  panel.append(header,scroller,footer);dialog.append(panel);
  document.body.append(launch,dialog);

  const page=global.location.pathname;
  const preferred=page.endsWith('summerhill.html')?'Summerhill':page.endsWith('plaza-east.html')?'Plaza East':'';
  let state=newState(preferred);
  let initialized=false;
  function grow(role,text,links=[]) {
    const m=create('div','ihc-item ihc-item-'+role);
    m.append(create('span','ihc-who',role==='guest'?t('You'):t('Leasing guide')),create('p','ihc-message',text));
    if (links.length) {
      const list=create('div','ihc-links');for(const {label,href} of links) list.append(a(label,href));m.append(list);
    }
    transcript.append(m);
    while (transcript.children.length>30) transcript.firstElementChild.remove();
    return m;
  }
  function render(data,fromChoice=false) {
    const entry=grow('guide',data.text,data.links);
    entry.tabIndex=-1;
    quick.replaceChildren();
    for (const [id,label] of data.options) {
      const suggestion=btn(label,'ihc-chip');
      suggestion.addEventListener('click',()=>{
        grow('guest',label);
        render(choose(state,id),true);
      });
      quick.append(suggestion);
    }
    if (fromChoice) entry.focus({preventScroll:true});
    // Pin the start of the latest answer rather than burying it below the choices.
    if (transcript.children.length>1) scroller.scrollTop=Math.max(0,entry.offsetTop-10);
  }
  function clear() {
    state=newState(preferred);input.value='';transcript.replaceChildren();render(welcome(preferred));scroller.scrollTop=0;initialized=true;
  }
  launch.addEventListener('click',()=>{
    if (dialog.open) return;
    if (!initialized) clear();
    dialog.showModal();document.documentElement.classList.add('ihc-active');launch.setAttribute('aria-expanded','true');title.focus({preventScroll:true});
  });
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
  dialog.addEventListener('close',()=>{
    document.documentElement.classList.remove('ihc-active');launch.setAttribute('aria-expanded','false');launch.focus({preventScroll:true});
  });
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const q=input.value.trim();if(!q)return;
    // Keep the dialogue usable without echoing visitor contact details.
    if (/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}|(?:\+?\d[ .()-]*){7,}/i.test(q)) {
      input.value='';
      render(answer('Please share contact details only on the leasing inquiry form. Nothing was sent.',topics,[contact(state)]));
      return;
    }
    input.value='';grow('guest',q);render(interpret(state,q));
  });
  reset.addEventListener('click',()=>{clear();title.focus({preventScroll:true});});
})(typeof window!=='undefined'?window:globalThis);
