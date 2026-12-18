const photoRules: Array<[RegExp, string]> = [
  [/기업부설연구소/, 'korean-lab-engineers.webp'],
  [/연구소 이력/, 'korean-rnd-gis-test.webp'],
  [/공장 · 연구소/, 'switchgear-factory.webp'],
  [/공지사항|보도자료|홍보영상|블로그/, 'company-office-campus.webp'],
  [/사업장 소개/, 'ansan-site-aerial.webp'],
  [/부서별 담당/, 'korean-office-departments.webp'],
  [/납품 사례/, 'rail-substation-dusk.webp'],
  [/공공기관 구매 안내/, 'public-building-switchgear.webp'],
  [/배전부터 시공·모니터링까지/, 'power-equipment-hall.webp'],
  [/^business\b|^사업분야/, 'switchgear-panels.webp'],
  [/인사말|greeting|ceo/, 'hq-building-facade.webp'],
  [/연혁|history/, 'switchgear-factory.webp'],
  [/특허|patent|blueprint|도면/, 'engineering-drawings.webp'],
  [/인증현황|certificate|인증|certification/, 'certificates-wall.webp'],
  [/주요 고객사|고객사|client|city|도시/, 'city-at-dusk.webp'],
  [/복리후생|benefit|부서별 담당|department|부서|team|meeting|office|회사|기업|담당|사무실/, 'korean-office-team.webp'],
  [/사업장 소개|location|aerial|부지/, 'factory-aerial.webp'],
  [/친환경 제품|green product|gis|가스절연|sf6|절연개폐/, 'outdoor-gis-equipment.webp'],
  [/환경.*안전 성과|성과|performance/, 'control-room-data.webp'],
  [/esg 방침|policy|sustainab|환경|안전|친환경/, 'company-campus.webp'],
  [/유지보수|a\/s|maintenance|서비스/, 'maintenance-engineer.webp'],
  [/자료실|다운로드|catalog|download/, 'product-catalogues.webp'],
  [/견적 문의|contact|quotation|문의|견적|faq|자주 묻는/, 'technical-catalogue.webp'],
  [/보도|홍보|공지|press|news|conference/, 'industry-conference.webp'],
  [/공공구매|공공기관|public|government/, 'public-institution.webp'],
  [/납품 사례|사례|case|납품|실적/, 'port-cranes.webp'],
  [/기업부설연구소|연구 분야|r&d|research|연구|laboratory|lab/, 'research-engineers.webp'],
  [/rail|railway|철도|전철/, 'railway-substation.webp'],
  [/busduct|부스덕트/, 'datacenter-busduct.webp'],
  [/server|data.?center|데이터센터/, 'datacenter-aisle-light.webp'],
  [/ess|solar|태양광|에너지저장/, 'energy-storage-system.webp'],
  [/monitor|dashboard|소프트웨어|안전진단|sdms|dcms/, 'power-monitoring-dashboard.webp'],
  [/solution|솔루션/, 'electrical-installation-team.webp'],
  [/engineer|technician|worker|작업자|엔지니어|시공|유지보수|점검|a\/s/, 'korean-engineer-panel.webp'],
  [/gis|가스절연|sf6|절연개폐/, 'outdoor-gis-equipment.webp'],
  [/switchgear|switchboard|distribution|수배전반|배전반|개폐장치/, 'switchgear-panels.webp'],
  [/factory|manufactur|공장|생산/, 'switchgear-factory.webp'],
  [/office|company|meeting|회사|기업|담당|사무실/, 'korean-office-team.webp'],
  [/business|사업분야/, 'switchgear-panels.webp'],
  [/public|government|building|공공|정부|공공기관/, 'public-institution.webp'],
  [/port|cargo|export|항만|수출|case|납품|실적/, 'port-cranes.webp'],
];

export function localPhoto(filename: string) {
  return `${import.meta.env.BASE_URL}images/${filename}`;
}

export function photoForContext(context: string) {
  const normalizedContext = context.toLowerCase();
  const match = photoRules.find(([pattern]) => pattern.test(normalizedContext));
  return localPhoto(match?.[1] ?? 'switchgear-panels.webp');
}
