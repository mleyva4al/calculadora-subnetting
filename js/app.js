function ipToInt(ip){
  return ip.split('.').reduce((a,o)=>(a<<8)+(+o),0)>>>0;
}

function intToIp(int){
  return [(int>>>24)&255,(int>>>16)&255,(int>>>8)&255,int&255].join('.');
}

function maskFromPrefix(p){
  return intToIp((0xffffffff<<(32-p))>>>0);
}

function calculate(){
  const net=document.getElementById("network").value.trim();
  const hosts=+document.getElementById("hosts").value;
  const list=document.getElementById("subnetList");
  list.innerHTML="";

  const match=net.match(/^(.+)\/(\d+)$/);
  if(!match)return alert("Red inválida");

  const baseIP=ipToInt(match[1]);
  const basePfx=+match[2];

  const bits=Math.ceil(Math.log2(hosts+2));
  const newPfx=32-bits;
  if(newPfx<basePfx)return alert("No es posible");

  const step=2**(32-newPfx);
  const usable=step-2;

  document.getElementById("out_mask").textContent=`/${newPfx} (${maskFromPrefix(newPfx)})`;
  document.getElementById("out_hosts").textContent=usable;
  document.getElementById("out_bits").textContent=bits;
  document.getElementById("out_subnets").textContent=2**(newPfx-basePfx);
  document.getElementById("out_msg").textContent="OK";

  for(let i=0;i<4;i++){
    const netInt=baseIP+i*step;
    const div=document.createElement("div");
    div.className="subnet";

    let ips=[];
    for(let h=1;h<=14;h++)ips.push(intToIp(netInt+h));

    div.innerHTML=`
      <strong>Subred ${i+1}</strong> ${intToIp(netInt)}/${newPfx}
      <pre>${ips.join("\n")}</pre>
    `;
    list.appendChild(div);
  }
}

function resetForm(){
  document.querySelectorAll("input").forEach(i=>i.value="");
  document.getElementById("subnetList").innerHTML="";
}
