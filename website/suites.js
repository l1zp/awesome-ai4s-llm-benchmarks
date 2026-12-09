'use strict';

// Navigation only. Child boards keep their own scores, metrics and URL fragments.
const BENCH_SUITES = [
  {
    id:'mutabench', name:'MutaBench',
    subtitle:['分子变体与性质预测','Molecular variants and properties'],
    groups:[
      {id:'variants', label:['单分子变体','Single-molecule variants'], children:[
        ['mutabenchprotein','蛋白质','Protein'],
        ['mutabenchrna','RNA','RNA'],
      ]},
      {id:'admet', label:['分子性质（ADMET）','Molecular properties (ADMET)'], children:[
        ['mutabenchadmetcls','分类','Classification'],
        ['mutabenchadmetreg','回归','Regression'],
      ]},
      {id:'interactions', label:['分子相互作用','Molecular interactions'], children:[
        ['mutabenchppi','蛋白质–蛋白质','Protein–protein'],
        ['mutabenchprna','蛋白质–RNA','Protein–RNA'],
        ['mutabenchpdna','蛋白质–DNA','Protein–DNA'],
        ['mutabenchplig','蛋白质–配体','Protein–ligand'],
      ]},
    ],
  },
];
const SUITE_MEMBERS = new Map(BENCH_SUITES.flatMap(suite=>suite.groups.flatMap(group=>
  group.children.map(([id,zh,en])=>[id,{suite,group,label:[zh,en]}])
)));
const suiteMember = id => SUITE_MEMBERS.get(id);
const suiteCardId = id => suiteMember(id)?.suite.id || id;
const suiteChildIds = suite => suite.groups.flatMap(group=>group.children.map(([id])=>id));
if(typeof module!=='undefined') module.exports={BENCH_SUITES,suiteMember,suiteCardId,suiteChildIds};
