s=require('fs'),d=process.env.MAKEFUN_INPUT_DIR??'/input'
s.writeFileSync((p=s.globSync(d+'/*')[0]).replace(/in/g,'out'),s.readFileSync(p,'utf8').replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:''))
