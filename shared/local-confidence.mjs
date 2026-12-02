// A teaching rule for synthetic claims only. This is not an assessment of GFW observations.
export const LOCAL_CONFIDENCE_RULE='synthetic-evidence-v1';

export function illustrativeConfidence({source,date,resolution,independentChecks}={}){
 if(!source||!date||!resolution||!Number.isInteger(independentChecks)||independentChecks<0||independentChecks>2)
  return {category:'Unknown',rule:'Missing source, date, resolution or check count',ruleId:LOCAL_CONFIDENCE_RULE};
 const category=independentChecks===2?'High':independentChecks===1?'Medium':'Low';
 return {category,rule:`${independentChecks} independent synthetic check${independentChecks===1?'':'s'} recorded`,ruleId:LOCAL_CONFIDENCE_RULE};
}

export const ILLUSTRATIVE_CONFIDENCE_EXAMPLES=[
 {claim:'Mock cell A',source:'Synthetic exercise',date:'2024-01-01',resolution:'0.1° illustrative grid',independentChecks:2},
 {claim:'Mock cell B',source:'Synthetic exercise',date:'2024-01-02',resolution:'0.1° illustrative grid',independentChecks:1},
 {claim:'Mock cell C',source:'Synthetic exercise',date:'2024-01-03',resolution:'0.1° illustrative grid',independentChecks:0},
];
