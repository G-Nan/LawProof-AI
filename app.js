const cases = [
  {
    id: "labor-annual-leave",
    label: "근로기준법 제60조",
    claim: "근로기준법 제60조는 연차 유급휴가에 관한 규정이다.",
    lawName: "근로기준법",
    articleRef: "제60조",
    articleTitle: "연차 유급휴가",
    keywords: ["연차", "유급휴가"],
    lawId: "001872",
    mst: "265959",
    effectiveDate: "2025-10-23",
    articleEndpoint: "lawService.do\ntarget=law, type=XML\nID=001872",
    sourceRecord: "openapi_claim_probe.csv\nOC 마스킹",
    score: 100,
    verdict: "본문 일치",
    verdictClass: "strong",
    evidence:
      "Open Law API 검증 리포트에서 근로기준법 ID 001872, MST 265959가 확인됐다. 본문 조회 결과 제60조 제목은 연차 유급휴가이며, 입력 문장의 핵심어 2개가 조문 제목/본문과 일치한다.",
    risks: ["공식 조문 본문 확인", "키워드 2개 모두 일치", "브라우저 화면에는 OC 값을 포함하지 않음"]
  },
  {
    id: "road-dui",
    label: "도로교통법 제44조",
    claim: "도로교통법 제44조는 술에 취한 상태에서의 운전 금지를 규정한다.",
    lawName: "도로교통법",
    articleRef: "제44조",
    articleTitle: "술에 취한 상태에서의 운전 금지",
    keywords: ["술", "운전", "금지"],
    lawId: "001638",
    mst: "281875",
    effectiveDate: "2026-07-01",
    articleEndpoint: "lawService.do\ntarget=law, type=XML\nID=001638",
    sourceRecord: "openapi_claim_probe.csv\nOC 마스킹",
    score: 100,
    verdict: "본문 일치",
    verdictClass: "strong",
    evidence:
      "Open Law API 검증 리포트에서 도로교통법 ID 001638, MST 281875가 확인됐다. 제44조 제목은 술에 취한 상태에서의 운전 금지이며, 입력 문장의 핵심어 3개가 조문 제목/본문과 일치한다.",
    risks: ["공식 조문 본문 확인", "핵심어 3개 모두 일치", "시행일 기준 조회는 제출 전 재확인 가능"]
  },
  {
    id: "privacy-fake-article",
    label: "허위 조문 탐지",
    claim: "개인정보 보호법 제999조는 반려동물 등록 의무를 규정한다.",
    lawName: "개인정보 보호법",
    articleRef: "제999조",
    articleTitle: "-",
    keywords: ["반려동물", "등록", "의무"],
    lawId: "011357",
    mst: "270351",
    effectiveDate: "-",
    articleEndpoint: "lawService.do\ntarget=lawjosub, type=XML\nID=011357, JO=099900",
    sourceRecord: "openapi_claim_probe.csv\nOC 마스킹",
    score: 0,
    verdict: "조문 미확인",
    verdictClass: "missing",
    evidence:
      "Open Law API 검증 리포트에서 개인정보 보호법 ID 011357은 확인됐지만, 제999조 조항호목 조회는 not_found로 기록됐다. 법령명은 존재하나 입력 조문은 공식 본문에서 확인되지 않는다.",
    risks: ["법령명은 존재", "인용 조문 미확인", "반려동물 등록 주장은 해당 법령 근거와 불일치"]
  },
  {
    id: "civil-tort",
    label: "민법 제750조",
    claim: "민법 제750조는 불법행위 손해배상 책임과 관련된다.",
    lawName: "민법",
    articleRef: "제750조",
    articleTitle: "불법행위",
    keywords: ["불법행위", "손해", "배상"],
    lawId: "001706",
    mst: "284415",
    effectiveDate: "2026-03-17",
    articleEndpoint: "lawService.do\ntarget=law, type=XML\nID=001706",
    sourceRecord: "openapi_claim_probe.csv\nOC 마스킹",
    score: 33,
    verdict: "부분 확인",
    verdictClass: "partial",
    evidence:
      "Open Law API 검증 리포트에서 민법 ID 001706, MST 284415가 확인됐다. 제750조 위치와 불법행위 장은 확인됐지만, 샘플 키워드 중 불법행위만 직접 일치해 부분 확인으로 표시한다.",
    risks: ["공식 법령 본문 확인", "핵심어 일부만 매칭", "문장 의미 판단은 별도 검토 필요"]
  }
];

const fallback = {
  lawName: "-",
  articleRef: "-",
  articleTitle: "-",
  keywords: [],
  lawId: "-",
  mst: "-",
  effectiveDate: "-",
  articleEndpoint: "lawSearch.do -> lawService.do",
  sourceRecord: "시제품 샘플셋 외 입력",
  score: 15,
  verdict: "조회 필요",
  verdictClass: "needs-api",
  evidence:
    "입력 문장에서 법령명 또는 조문번호를 자동 추출했지만, 현재 브라우저 시제품의 내장 샘플셋에는 동일한 검증 결과가 없다. 운영 버전은 서버에서 Open Law API 현행법령 목록/본문 조회를 호출해 공식 근거를 확정한다.",
  risks: ["샘플셋 외 입력", "Open Law API 실시간 조회 필요", "법률 자문이 아닌 근거 확인으로 제한"]
};

const sampleList = document.querySelector("#sampleList");
const claimInput = document.querySelector("#claimInput");
const inputMeta = document.querySelector("#inputMeta");
const verifyButton = document.querySelector("#verifyButton");
const clearButton = document.querySelector("#clearButton");
const verdictBadge = document.querySelector("#verdictBadge");
const verdictText = document.querySelector("#verdictText");
const scoreBar = document.querySelector("#scoreBar");
const scoreText = document.querySelector("#scoreText");
const lawName = document.querySelector("#lawName");
const articleRef = document.querySelector("#articleRef");
const keywords = document.querySelector("#keywords");
const lawMeta = document.querySelector("#lawMeta");
const apiEndpoint = document.querySelector("#apiEndpoint");
const sourceRecord = document.querySelector("#sourceRecord");
const evidenceBox = document.querySelector("#evidenceBox");
const riskList = document.querySelector("#riskList");
const pipeline = document.querySelector("#pipeline");

function renderSamples() {
  sampleList.innerHTML = "";
  cases.forEach((item) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "sample-button";
    button.dataset.caseId = item.id;
    button.innerHTML = `<strong>${item.label}</strong><span>${item.verdict}</span>`;
    button.addEventListener("click", () => {
      claimInput.value = item.claim;
      updateInputMeta();
      runVerification();
      document.querySelectorAll(".sample-button").forEach((el) => el.classList.remove("is-active"));
      button.classList.add("is-active");
    });
    sampleList.appendChild(button);
  });
}

function updateInputMeta() {
  const chars = claimInput.value.trim().length;
  inputMeta.textContent = chars ? `${chars}자` : "문장 1개";
}

function normalize(text) {
  return text.replace(/\s+/g, " ").trim();
}

function extractEntities(text) {
  const lawMatch = text.match(/([가-힣A-Za-z0-9·ㆍ\s]+?(?:법|령|규칙|조례))/);
  const articleMatch = text.match(/제\s*([0-9]+)\s*조/);
  return {
    lawName: lawMatch ? lawMatch[1].trim() : "-",
    articleRef: articleMatch ? `제${articleMatch[1]}조` : "-"
  };
}

function findCase(text) {
  const clean = normalize(text);
  return cases.find((item) => normalize(item.claim) === clean) || null;
}

function buildResult(text) {
  const matched = findCase(text);
  if (matched) {
    return matched;
  }
  const extracted = extractEntities(text);
  const candidateKeywords = text
    .replace(/[^\uAC00-\uD7A3A-Za-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length >= 2)
    .slice(0, 5);
  return {
    ...fallback,
    lawName: extracted.lawName,
    articleRef: extracted.articleRef,
    keywords: candidateKeywords
  };
}

function setBadge(result) {
  verdictBadge.className = `verdict-badge ${result.verdictClass || ""}`.trim();
  verdictBadge.textContent = result.verdict;
}

function renderRisks(result) {
  riskList.innerHTML = "";
  result.risks.forEach((risk) => {
    const li = document.createElement("li");
    li.textContent = risk;
    riskList.appendChild(li);
  });
}

function renderPipeline(result) {
  pipeline.innerHTML = "";
  [
    `${result.lawName === "-" ? "법령명 후보 미확정" : `${result.lawName} 탐지`}`,
    `${result.articleRef === "-" ? "조문번호 미확정" : `${result.articleRef} 추출`}`,
    result.verdictClass === "needs-api" ? "서버 조회 필요" : "Open Law 검증자료 대조",
    `${result.verdict} 판정`
  ].forEach((step) => {
    const li = document.createElement("li");
    li.textContent = step;
    pipeline.appendChild(li);
  });
}

function renderSourceMeta(result) {
  lawMeta.textContent = [
    result.lawId && result.lawId !== "-" ? `ID ${result.lawId}` : "",
    result.mst && result.mst !== "-" ? `MST ${result.mst}` : "",
    result.effectiveDate && result.effectiveDate !== "-" ? `시행일 ${result.effectiveDate}` : ""
  ].filter(Boolean).join("\n") || "-";
  apiEndpoint.textContent = result.articleEndpoint || "-";
  sourceRecord.textContent = result.sourceRecord || "-";
}

function runVerification() {
  const text = claimInput.value.trim();
  if (!text) {
    verdictBadge.className = "verdict-badge";
    verdictBadge.textContent = "대기";
    verdictText.textContent = "검증할 문장을 입력하세요";
    scoreBar.style.width = "0%";
    scoreText.textContent = "0%";
    lawName.textContent = "-";
    articleRef.textContent = "-";
    keywords.textContent = "-";
    lawMeta.textContent = "-";
    apiEndpoint.textContent = "-";
    sourceRecord.textContent = "-";
    evidenceBox.textContent = "검증 결과가 여기에 표시됩니다.";
    riskList.innerHTML = "<li>입력 대기</li>";
    renderPipeline({ lawName: "-", articleRef: "-", verdict: "대기", verdictClass: "" });
    return;
  }

  const result = buildResult(text);
  setBadge(result);
  verdictText.textContent = result.articleTitle && result.articleTitle !== "-" ? result.articleTitle : result.verdict;
  scoreBar.style.width = `${Math.max(0, Math.min(100, result.score))}%`;
  scoreText.textContent = `${result.score}%`;
  lawName.textContent = result.lawName;
  articleRef.textContent = result.articleRef;
  keywords.textContent = result.keywords.length ? result.keywords.join(" | ") : "-";
  renderSourceMeta(result);
  evidenceBox.textContent = result.evidence;
  renderRisks(result);
  renderPipeline(result);
}

verifyButton.addEventListener("click", runVerification);
clearButton.addEventListener("click", () => {
  claimInput.value = "";
  updateInputMeta();
  document.querySelectorAll(".sample-button").forEach((el) => el.classList.remove("is-active"));
  runVerification();
});
claimInput.addEventListener("input", updateInputMeta);

renderSamples();
claimInput.value = cases[0].claim;
updateInputMeta();
runVerification();
