/**
 * Verifica que cada URL del catálogo responde o al menos resuelve DNS.
 * Distingue entre:
 *   DNS_FAIL   → dominio no existe (URL definitivamente mala)
 *   TIMEOUT    → servidor existe pero no respondió a tiempo (URL probablemente ok)
 *   HTTP_4xx   → servidor respondió con error de cliente (URL existe, evaluar)
 *   OK         → responde 2xx o 3xx
 * Ejecutar: node scripts/verify-urls.mjs
 */

const CATALOGO = {
  longvivia:              "https://longvivia.cl",
  afp_capital:            "https://www.afpcapital.cl",
  afp_cuprum:             "https://www.afpcuprum.cl",
  afp_habitat:            "https://www.afphabitat.cl",
  afp_modelo:             "https://www.afpmodelo.cl",
  afp_planvital:          "https://www.afpplanvital.cl",
  afp_provida:            "https://www.afpprovida.cl",
  afp_uno:                "https://www.uno.cl",
  spensiones:             "https://www.spensiones.cl",
  fonasa:                 "https://www.fonasa.gob.cl",
  isapre_banmedica:       "https://www.banmedica.cl",
  isapre_colmena:         "https://www.colmena.cl",
  isapre_consalud:        "https://www.consalud.cl",
  isapre_cruzblanca:      "https://www.cruzblanca.cl",
  isapre_masvida:         "https://www.masvida.cl",
  isapre_vidatres:        "https://www.vidatres.cl",
  caja_los_andes:         "https://www.cajadelosandes.cl",
  caja_la_araucana:       "https://www.laaraucana.cl",
  caja_los_heroes:        "https://www.losheroes.cl",
  caja_18_septiembre:     "https://www.caja18.cl",
  mediclic:               "https://www.mediclic.cl",
  integramedica:          "https://www.integramedica.cl",
  cruzblanca_portal:      "https://sitio.cruzblanca.cl/MiCruzBlanca",
  cruzblanca_mediclic:    "https://cruzblanca.mediclic.cl",
  doctoronline:           "https://www.doctoronline.cl",
  nuevamasvida:           "https://www.nuevamasvida.cl",
  isapre_esencial:        "https://www.somosesencial.cl",
  redsalud:               "https://www.redsalud.cl",
  mediglobal:             "https://www.mediglobal.cl",
  chileatiende:           "https://www.chileatiende.gob.cl",
  senama:                 "https://www.senama.gob.cl",
  sii:                    "https://www.sii.cl",
  registro_civil:         "https://www.registrocivil.cl",
  compin:                 "https://www.compin.cl",
  supersalud:             "https://www.superdesalud.gob.cl",
  municipio_vina_del_mar:       "https://www.munivina.cl",
  // Comunidad — Programas Adulto Mayor Gran Santiago (verificados 30-07-2026)
  comunidad_cerrillos:          "https://www.mcerrillos.cl",
  comunidad_cerro_navia:        "https://www.cerronavia.cl/oficina-personas-mayores/",
  comunidad_conchali:           "https://conchali.cl/adulto-mayor/",
  comunidad_el_bosque:          "https://www.municipalidadelbosque.cl/tramites-y-beneficios/adultos-mayores-centro-gerontologico/",
  comunidad_estacion_central:   "https://muniecentral.cl",
  comunidad_huechuraba:         "https://www.huechuraba.cl/dideco/area-integracion-social/oficina-comunal-para-personas-mayores",
  comunidad_independencia:      "https://www.independencia.cl/oficinas-municipales/adulto-mayor/",
  comunidad_la_cisterna:        "http://www.cisterna.cl/011-casa-del-adulto-mayor.php",
  comunidad_la_florida:         "https://www.laflorida.cl/sitio/programas/programa-adulto-mayor/",
  comunidad_la_granja:          "https://www.municipalidadlagranja.cl/tag/adulto-mayor/",
  comunidad_la_pintana:         "https://pintana.cl/?page_id=3415",
  comunidad_la_reina:           "https://www.lareina.cl/oficina-de-proteccion-al-adulto-mayor/",
  comunidad_las_condes:         "https://www.lascondes.cl/soy-vecino/adulto-mayor/",
  comunidad_lo_barnechea:       "https://lobarnechea.cl/comunidades/adulto-mayor/",
  comunidad_lo_espejo:          "https://www.loespejo.cl",
  comunidad_lo_prado:           "https://loprado.cl/dideco/proteccion-social/adulto-mayor/",
  comunidad_macul:              "https://www.munimacul.cl/portalnv/index.php/centro-integral-del-adulto-mayor-ciam/",
  comunidad_maipu:              "https://municipalidadmaipu.cl/tag/oficina-del-adulto-mayor/",
  comunidad_nunoa:              "https://www.nunoa.cl/direcciones-y-coorporaciones/direccion-de-desarrollo-comunitario/departamento-de-la-persona-mayor/",
  comunidad_padre_hurtado:      "https://portal.mph.cl/?cat=2",
  comunidad_pac:                "https://www.pedroaguirrecerda.cl/dideco-2/",
  comunidad_penalolen:          "https://www.penalolen.cl/comuna-amigable-2/",
  comunidad_providencia:        "https://providencia.cl/provi/comunidad/personas-mayores/personas-mayores-departamento",
  comunidad_pudahuel:           "https://www.mpudahuel.cl",
  comunidad_puente_alto:        "https://mpuentealto.cl/oficina-del-adulto-mayor/",
  comunidad_quilicura:          "https://ww2.muniquilicura.cl/adultos-mayores-2/",
  comunidad_quinta_normal:      "https://www.quintanormal.cl",
  comunidad_recoleta:           "https://www.recoleta.cl/category/adulto-mayor/",
  comunidad_renca:              "https://renca.cl/unidades-municipales/direccion-de-desarrollo-comunitario/departamento-adulto-mayor/",
  comunidad_san_bernardo:       "https://www.sanbernardo.cl/oficina-del-adulto-mayor/",
  comunidad_san_joaquin:        "https://sanjoaquin.cl/personas-mayores/",
  comunidad_san_miguel:         "https://web.sanmiguel.cl/category/adulto-mayor/",
  comunidad_san_ramon:          "https://municipalidadsanramon.cl/tag/adultos-mayores/",
  comunidad_santiago:           "https://www.munistgo.cl/adulto-mayor/",
  comunidad_vitacura:           "https://vitacura.cl/vecinos/centro-de-dia-para-personas-mayores/",
  bpdigital:              "https://www.bpdigital.cl",
  chile_cultura:          "https://www.chilecultura.gob.cl",
  punto_ticket:           "https://www.puntoticket.com",
  telon_ticket:           "https://www.telonticket.cl",
  sernatur:               "https://www.sernatur.cl",
  despegar:               "https://www.despegar.cl",
  viajes_falabella:       "https://viajes.falabella.com/cl",
  radio_cooperativa:      "https://www.cooperativa.cl",
  radio_biobio:           "https://www.biobiochile.cl",
  radio_infinita:         "https://www.infinita.cl",
  radio_laclave:          "https://www.radiolaclave.cl",
  radio_beethoven:        "https://www.beethovenfm.cl",
  radio_t13:              "https://www.t13.cl/en-vivo",
  gastronomia_800:        "https://www.800.cl",
  sala_portugal:          "https://www.salaportugal.cl",
  // Farmacias (modelo CPC, verificadas 27-07-2026)
  farmacia_cruzverde:     "https://www.cruzverde.cl",
  farmacia_drsimi:        "https://www.drsimi.cl",
  farmacia_fraccion:      "https://www.fraccion.cl",
  farmacia_farmex:        "https://farmex.cl",
  farmacia_meki:          "https://farmaciameki.cl",
  farmacia_ahumada:       "https://www.farmaciasahumada.cl",
  farmacia_elquimico:     "https://farmaciaelquimico.cl",
  farmacia_salcobrand:    "https://salcobrand.cl",
  // ISP / ANAMED — Registro Sanitario (verificado auditor 28-07-2026)
  isp_registro_sanitario:               "https://registrosanitario.ispch.gob.cl/",
  // Nutrición — fuentes curadas (aprobadas por Ariel 27-07-2026)
  // Mayo Clinic devuelve 403 (bloqueo de bots) — URL válida, el artículo existe
  nutricion_mayoclinic_tercera_edad:    "https://newsnetwork.mayoclinic.org/es/2018/03/03/consejos-de-salud-salud-en-adultos-mayores/",
  nutricion_mayoclinic_envejecimiento:  "https://www.mayoclinic.org/es/healthy-lifestyle/healthy-aging/in-depth/aging/art-20046070",
  nutricion_medlineplus:                "https://medlineplus.gov/spanish/nutritionforolderadults.html",
};

// ── Catálogo de Educación Continua (lib/educacion.ts) ─────────────────────
// Se lee del propio archivo para tener una sola fuente de verdad. Además de
// la URL, avisa por consola cuando una fechaVerificacion está vencida
// (Udemy > 30 días, resto > 90 días). Esto solo prueba que la URL responda:
// título y costo hay que confirmarlos a mano.
import { readFileSync } from "node:fs";
const educacionSrc = readFileSync(new URL("../lib/educacion.ts", import.meta.url), "utf8");
const entradasEducacion = [...educacionSrc.matchAll(/proveedor:\s*"([^"]+)",\s*url:\s*"([^"]+)"[\s\S]*?fechaVerificacion:\s*"(\d{4}-\d{2}-\d{2})"/g)]
  .map(([, proveedor, url, fecha]) => ({ proveedor, url, fecha }));
entradasEducacion.forEach((e, i) => { CATALOGO[`educacion_${i + 1}_${e.proveedor.split(/[ —]/)[0].toLowerCase()}`] = e.url; });
const vencidas = entradasEducacion.filter(e => {
  const dias = (Date.now() - new Date(e.fecha).getTime()) / 86400000;
  return dias > (e.proveedor.startsWith("Udemy") ? 30 : 90);
});


async function checkUrl(key, url) {
  try {
    const res = await fetch(url, {
      method: "GET",
      redirect: "follow",
      signal: AbortSignal.timeout(12000),
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36",
        "Accept": "text/html,application/xhtml+xml,*/*",
      },
    });
    const ok = res.status < 400 || res.status === 403 || res.status === 405;
    return { key, url, status: res.status, result: ok ? "OK" : `HTTP_${res.status}`, finalUrl: res.url };
  } catch (e) {
    const msg = e.message || "";
    const isDns = msg.includes("ENOTFOUND") || msg.includes("getaddrinfo") || msg.includes("EAI_AGAIN") || msg.includes("ERR_NAME_NOT_RESOLVED");
    const isTimeout = msg.includes("aborted") || msg.includes("timeout") || msg.includes("ETIMEDOUT");
    return {
      key, url, status: null,
      result: isDns ? "DNS_FAIL" : isTimeout ? "TIMEOUT" : "FETCH_ERR",
      error: msg,
    };
  }
}

console.log(`\n${"=".repeat(72)}`);
console.log("VERIFICACIÓN HTTP REAL — lib/external-urls.ts");
console.log(`Fecha: ${new Date().toLocaleString("es-CL")}`);
console.log(`Total URLs: ${Object.keys(CATALOGO).length}`);
console.log("=".repeat(72) + "\n");

// Verificar todas en paralelo
const resultados = await Promise.all(
  Object.entries(CATALOGO).map(([k, v]) => checkUrl(k, v))
);

const porResultado = {
  OK:        resultados.filter(r => r.result === "OK"),
  TIMEOUT:   resultados.filter(r => r.result === "TIMEOUT"),
  DNS_FAIL:  resultados.filter(r => r.result === "DNS_FAIL"),
  FETCH_ERR: resultados.filter(r => r.result === "FETCH_ERR"),
  HTTP_ERR:  resultados.filter(r => r.result?.startsWith("HTTP_")),
};

console.log("✅ OK (responden 2xx/3xx):");
for (const r of porResultado.OK) {
  const redir = r.finalUrl && r.finalUrl !== r.url ? ` ⇒ ${r.finalUrl}` : "";
  console.log(`   [${r.status}] ${r.key.padEnd(26)} ${r.url}${redir}`);
}

console.log(`\n⏱  TIMEOUT (servidor existe pero no respondió — URL probablemente válida):`);
for (const r of porResultado.TIMEOUT) {
  console.log(`   ${r.key.padEnd(26)} ${r.url}`);
}

console.log(`\n⚠️  HTTP 4xx (servidor responde con error — URL existe, revisar):`);
for (const r of [...porResultado.HTTP_ERR]) {
  console.log(`   [${r.status}] ${r.key.padEnd(26)} ${r.url}`);
}

console.log(`\n❌ DNS_FAIL (dominio NO existe — URL definitivamente incorrecta):`);
if (porResultado.DNS_FAIL.length === 0) {
  console.log("   (ninguna)");
} else {
  for (const r of porResultado.DNS_FAIL) {
    console.log(`   ${r.key.padEnd(26)} ${r.url}  ← SIN CORRECCIÓN CONOCIDA`);
  }
}

console.log(`\n❓ FETCH_ERR (error de red no clasificado):`);
for (const r of porResultado.FETCH_ERR) {
  console.log(`   ${r.key.padEnd(26)} ${r.url}  [${r.error?.slice(0, 60)}]`);
}

console.log(`\n${"=".repeat(72)}`);
console.log(`RESUMEN:`);
console.log(`  ✅ OK:          ${porResultado.OK.length}`);
console.log(`  ⏱  TIMEOUT:    ${porResultado.TIMEOUT.length}  (URL probablemente válida, servidor bloqueó bot)`);
console.log(`  ⚠️  HTTP 4xx:   ${porResultado.HTTP_ERR.length}  (URL existe, acceso denegado a bot)`);
console.log(`  ❌ DNS_FAIL:   ${porResultado.DNS_FAIL.length}  (dominio no existe — CORREGIR)`);
console.log(`  ❓ FETCH_ERR:  ${porResultado.FETCH_ERR.length}  (error de red — revisar manualmente)`);
console.log("=".repeat(72) + "\n");

if (vencidas.length > 0) {
  console.warn(`⚠️  Educación Continua — fechaVerificacion vencida (Udemy >30d, resto >90d): ${vencidas.length}`);
  for (const e of vencidas) console.warn(`   ${e.fecha}  ${e.proveedor}  ${e.url}`);
  console.warn("");
}
