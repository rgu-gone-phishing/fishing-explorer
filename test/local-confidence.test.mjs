import test from 'node:test';
import assert from 'node:assert/strict';
import {ILLUSTRATIVE_CONFIDENCE_EXAMPLES,illustrativeConfidence,LOCAL_CONFIDENCE_RULE} from '../shared/local-confidence.mjs';

test('synthetic local rule examples trace High, Medium and Low to their evidence',()=>{
 assert.deepEqual(ILLUSTRATIVE_CONFIDENCE_EXAMPLES.map(example=>illustrativeConfidence(example).category),['High','Medium','Low']);
 for(const example of ILLUSTRATIVE_CONFIDENCE_EXAMPLES){const result=illustrativeConfidence(example);assert.equal(result.ruleId,LOCAL_CONFIDENCE_RULE);assert.match(result.rule,new RegExp(`^${example.independentChecks} independent`));assert.equal(example.source,'Synthetic exercise');}
 assert.equal(illustrativeConfidence({source:'Synthetic exercise',date:'2024-01-01',resolution:'0.1°'}).category,'Unknown');
});
