d=process.env.MAKEFUN_INPUT_DIR||"/input";f=require("fs");p=f.globSync(d+"/*")[0];f.writeFileSync(p.replace(/in/g,"out"),f.readFileSync(p,"utf8").replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:""))
