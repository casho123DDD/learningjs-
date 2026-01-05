// ===== BODY =====
document.body.style.margin = "0";
document.body.style.fontFamily = "Arial, sans-serif";
document.body.style.display = "flex";
document.body.style.flexDirection = "column";
document.body.style.minHeight = "100vh";
document.body.style.overflowX = "hidden";

// ===== SIDEBAR =====
const sidebar = document.createElement("div");
sidebar.style.cssText = `
  position:fixed;
  top:60px;
  left:0;
  width:200px;
  height:calc(100vh - 60px);
  background:#0b2c3d;
  color:white;
  padding:15px;
  transform: translateX(-100%);
  transition: transform 0.3s ease;
  z-index:999;
`;
document.body.appendChild(sidebar);

// ===== SIDEBAR TOGGLE BUTTON =====
const toggleBtn = document.createElement("button");
toggleBtn.textContent = "=";
toggleBtn.style.cssText = `
  position:fixed;
  top:10px;
  left:10px;
  font-size:20px;
  cursor:pointer;
  z-index:1000;
`;
document.body.appendChild(toggleBtn);

// ===== SIDEBAR LINKS =====
const sideLinks = [];
["HOME", "SERVICE", "ABOUT US", "CONTACT US", "Garsoor"].forEach(text => {
  const link = document.createElement("div");
  link.textContent = text;
  link.style.cssText = `padding:10px; cursor:pointer;`;
  sidebar.appendChild(link);
  sideLinks.push(link);
});

// ===== HEADER =====
const header = document.createElement("header");
header.textContent = "Welcome to My JS Website";
header.style.cssText =
  "background:#4CAF50; color:white; padding:15px; font-size:22px; text-align:center;";
document.body.appendChild(header);

// ===== MAIN WRAPPER =====
const wrapper = document.createElement("div");
wrapper.style.cssText = `
  width:100%;
  flex:1;
  display:flex;
  flex-direction:column;
  background:white;
  text-align:center;
`;
document.body.appendChild(wrapper);

// ===== NAVIGATION =====
const nav = document.createElement("nav");
nav.style.cssText =
  "background:#4CAF79; padding:10px; text-align:center;";
wrapper.appendChild(nav);

const ul = document.createElement("ul");
ul.style.cssText = "list-style:none; margin:0; padding:0;";
nav.appendChild(ul);

// ===== CONTENT WRAPPER =====
const contentWrapper = document.createElement("div");
contentWrapper.style.cssText = `
  flex:1;
  padding:20px;
  transition: margin-left 0.3s ease;
`;
wrapper.appendChild(contentWrapper);

// ===== MAIN =====
const main = document.createElement("main");
contentWrapper.appendChild(main);

// ===== SECTION CREATOR =====
function createSection(title, text) {
  const section = document.createElement("section");
  section.style.display = "none";

  const h2 = document.createElement("h2");
  h2.textContent = title;

  const p = document.createElement("p");
  p.textContent = text;

  section.appendChild(h2);
  section.appendChild(p);
  return section;
}

// ===== HOME SECTION =====
const homeSection = document.createElement("section");
homeSection.style.display = "block";

homeSection.innerHTML = `
  <h2>Main Page</h2>

  <p>Xogt website kan waxaa lagu diyaariyay qeebo kale duwan oo ah:</p>
  <p>Service : waxa lagu diyaariyay examples ka chaptertadara.</p>
  <p>About : waxa lagu diyaariyay xogayda.</p>
  <p>contect : waxa lagu diyariyay form.</p>


  <br>
  <h3 style="margin-top:25px;"></h3>

`;
document.body.appendChild(homeSection);

// ======CHAPTERS — ALL EXAMPLES (7, 8, 9)=======

const chapters = [
  /* ──────────────── CHAPTER 7 ──────────────── */
  {
    name: "Chapter 7",
    examples: [
      { title:"Object — person", exampleText:`let person={ name : "abdi", age : "25", city : "mogadisho"}; console.log(person);`,
        runEffect:()=>{},
        output:()=> JSON.stringify({name:"abdi",age:"25",city:"mogadisho"},null,2)
      },
      { title:"Function — teacher", exampleText:`function teacher(name,age,major){this.name=name; this.age=age; this.major=major;} let t1=new teacher("mohamed",20,"logic"); let t2=new teacher("jamila",20,"js"); console.log(t1,t2);`,
        runEffect:()=>{},
        output:()=> JSON.stringify({t1:{name:"mohamed",age:20,major:"logic"},t2:{name:"jamila",age:20,major:"js"}},null,2)
      },
      { title:"Class — fruits", exampleText:`class fruits{constructor(fruits,color){this.fruits=fruits; this.color=color;}} let f1=new fruits("banana","yellow"); let f2=new fruits("tomato","red"); console.log(f1,f2);`,
        runEffect:()=>{},
        output:()=> JSON.stringify({f1:{fruits:"banana",color:"yellow"},f2:{fruits:"tomato",color:"red"}},null,2)
      },
      { title:"Class — clases", exampleText:`class clases{constructor(name,age,Adress){this.name=name; this.age=age; this.Adress=Adress;}} let s=new clases("abdi",1,"mogadisho"); console.log(s);`,
        runEffect:()=>{},
        output:()=> JSON.stringify({name:"abdi",age:1,Adress:"mogadisho"},null,2)
      },
      { title:"Starting object", exampleText:`let student={name:"ali",age:20}; console.log(student);`,
        runEffect:()=>{},
        output:()=> JSON.stringify({name:"ali",age:20},null,2)
      },
      { title:"Modify object", exampleText:`student.age=21; student.name="asli";`,
        runEffect:()=>{},
        output:()=> JSON.stringify({name:"asli",age:21},null,2)
      },
      { title:"Add property", exampleText:`student.nationalaty="somali"; student.phonenumber="123456";`,
        runEffect:()=>{},
        output:()=> JSON.stringify({name:"asli",age:21,nationalaty:"somali",phonenumber:"123456"},null,2)
      },
      { title:"Function inside object", exampleText:`let stu={name:"ali",great:function(){return "Hello, my name is "+this.name;}}; stu.great();`,
        runEffect:()=>{},
        output:()=> "Hello, my name is ali"
      },
      { title:"for-in loop", exampleText:`for(let k in student){console.log(k+": "+student[k]);}`,
        runEffect:()=>{},
        output:()=> "name: ali\nage: 20\nphone: 111"
      },
      { title:"JSON parse/stringify", exampleText:`let d='{"name":"ali","age":20}'; let obj=JSON.parse(d); let str=JSON.stringify(obj); console.log(str);`,
        runEffect:()=>{},
        output:()=> "✔ JSON converted object <-> string"
      }
    ]
  },

  // ──────────────── CHAPTER 8 ──────────────── 
  {
    name:"Chapter 8",
    examples:[
      {
        title:"getElementById",
        exampleText:`<h1 id="Heading">This is Heading</h1>`,
        runEffect:()=>{
          let h=document.getElementById("Heading");
          if(h){ h.style.color="blue"; document.body.style.background="lightgreen"; }
        },
        output:()=> "✔ Heading → Blue  |  ✔ Page → Green"
      },
      {
        title:"getElementsByTagName",
        exampleText:`<div>First Box</div><div>Second Box</div>`,
        runEffect:()=>{
          let divs=document.getElementsByTagName("div");
          for(let d of divs){ d.style.background="lightblue"; }
        },
        output:()=> "All <div> → LightBlue"
      },
      {
        title:"getElementsByClassName",
        exampleText:`<p class="Class">Paragraph 1</p><p class="Class">Paragraph 2</p>`,
        runEffect:()=>{
          let cls=document.getElementsByClassName("Class");
          for(let c of cls){ c.style.color="green"; }
        },
        output:()=> "Paragraphs with class='Class' → Green"
      },
      {
        title:"getElementsByName",
        exampleText:`<input name="username">`,
        runEffect:()=>{
          let ns=document.getElementsByName("username");
          for(let n of ns){ n.style.border="2px solid red"; }
        },
        output:()=> "Input[name=username] → Red Border"
      }
    ]
  },

  // ──────────────── CHAPTER 9 EVENTS ──────────────── 
  {
    name:"Chapter 9",
    examples:[
      {
        title:"Click Event",
        exampleText:`<button id="btn">Click</button><p id="msg"></p>`,
        runEffect:()=>{
          let m=document.getElementById("msg");
          if(m) m.innerText="Click Worked!";
        },
        output:()=> "Text changed after clicking"
      },
      {
        title:"Mouse Over",
        exampleText:`<div id="box" style="width:200px;height:60px;border:1px solid black;">Hover</div>`,
        runEffect:()=>{
          let b=document.getElementById("box");
          if(b) b.style.background="yellow";
        },
        output:()=> "Box highlighted yellow"
      },
      {
        title:"Key Typing",
        exampleText:`<input id="name"><p id="display"></p>`,
        runEffect:()=>{
          let d=document.getElementById("display");
          if(d) d.innerText="Typing... (live update)";
        },
        output:()=> "Display shows what user types"
      },
      {
        title:"Form Validation",
        exampleText:`<input id="email"><p id="error"></p>`,
        runEffect:()=>{
          let e=document.getElementById("error");
          if(e) e.innerText="Email required!";
        },
        output:()=> "Validation message shown"
      }
    ]
  }
];


  // DO NOT TOUCH — RENDER SYSTEM


// ===== SERVICE SECTION =====
const serviceSection=document.createElement("section");
serviceSection.style.display="none";
serviceSection.innerHTML=`<h2>Chapters — Examples</h2>`;
const chapterBtns=document.createElement("div");
const examplesContainer=document.createElement("div");
serviceSection.appendChild(chapterBtns);
serviceSection.appendChild(examplesContainer);

// ===== ADD BUTTONS =====
chapters.forEach(ch=>{
  const btn=document.createElement("button");
  btn.textContent=ch.name;
  btn.style.cssText="margin:5px;padding:12px 20px;background:#0b2c3d;color:white;border:none;border-radius:5px;cursor:pointer;font-size:17px;";
  chapterBtns.appendChild(btn);

  btn.onclick=()=>{
    examplesContainer.innerHTML="";
    ch.examples.forEach((example,i)=>{
      const box=document.createElement("div");
      box.style.cssText="border:1px solid #888;padding:15px;border-radius:8px;margin:10px auto;width:70%;background:#fafafa;text-align:left;";
      
      box.innerHTML=`
        <h3>Example ${i+1}: ${example.title}</h3>
        <pre style="background:#272822;color:white;padding:12px;border-radius:5px;white-space:pre-wrap;">${example.exampleText}</pre>
        <button class="showAns" style="margin-top:8px;padding:8px 12px;background:#4CAF50;color:white;border:none;border-radius:5px;">Show Answer / Output</button>
        <pre class="output" style="margin-top:10px;background:#eee;padding:10px;border-radius:5px;display:none;"></pre>
      `;

      box.querySelector(".showAns").onclick=()=>{
        const op=box.querySelector(".output");
        op.style.display="block";
        if(example.runEffect) example.runEffect(); 
        op.textContent=example.output();
      };

      examplesContainer.appendChild(box);
    });
  };
});

// ===== OTHER SECTIONS =====
// ===== ABOUT SECTION =====
const aboutSection = document.createElement("section");
aboutSection.style.display = "none";

aboutSection.innerHTML = `
  <h1>Final Project</h1>
  <h2>About Me</h2>
  <p><strong>Magaca:</strong> Aasho Abdulaahi Nuur</p>
  <p><strong>ID:</strong> 1500920</p>
  <p><strong>Email:</strong> caashocabdulahi8gmail.com</p>
  <p><strong>Number:</strong> 0612239292</p>
  <p><strong>Jaamacadda:</strong> Jazeera University</p>
  <p><strong>Class:</strong> cs15A</p>
  <p><strong>Website:</strong> <a href="https://garsoorpn.com/" target="_blank">Booqo Garsoor PN</a></p>
    <p><strong>Website:</strong> <a href="" target="_blank"></a></p>
  <br>
  <p style="color:gray;font-size:14px;">welcome to my information.</p>
`;
// ===== CONTACT SECTION SAX AH =====
const contactSection = document.createElement("section");
contactSection.style.display = "none";
contactSection.innerHTML = `
  <h2>Contact Us</h2>

  <input id="fullName" placeholder="Full Name" style="padding:8px; width:250px;"><br><br>
  <input id="email" placeholder="Email" style="padding:8px; width:250px;"><br><br>
  <textarea id="message" placeholder="Your Message" style="padding:8px; width:250px; height:80px;"></textarea><br><br>

  <p id="errorMsg" style="color:red;font-weight:bold;margin:5px 0;"></p>

  <button id="sendBtn" style="padding:10px 25px; background:#4CAF50; color:white; border:none; border-radius:6px; cursor:pointer;">
    Send Message
  </button>
`;

contactSection.querySelector("#sendBtn").onclick = () => {
  const fullName = contactSection.querySelector("#fullName").value.trim();
  const email = contactSection.querySelector("#email").value.trim();
  const message = contactSection.querySelector("#message").value.trim();
  const errorMsg = contactSection.querySelector("#errorMsg");

  if (!fullName || !email || !message) {
    errorMsg.textContent = "Fadlan buuxi meelaha banaan!";
  } else {
    errorMsg.textContent = "";
    alert("Mahadsanid! Fariintaada waan helnay ✔");
  }
};

// ===== ADD SECTIONS =====
main.appendChild(homeSection);
main.appendChild(serviceSection);
main.appendChild(aboutSection);
main.appendChild(contactSection);

// ===== SHOW/HIDE SECTIONS =====
function showSection(sec){
  [homeSection,serviceSection,aboutSection,contactSection]
  .forEach(s=>s.style.display="none");
  sec.style.display="block";
}
showSection(homeSection);

// ===== MENU LINKS =====
[homeSection,serviceSection,aboutSection,contactSection]
.forEach((sec,i)=>{
  const li=document.createElement("li");
  li.style.display="inline";
  li.style.margin="0 15px";

  const a=document.createElement("a");
  a.href="#";
  a.style.cssText="color:white;font-size:18px;text-decoration:none;";
  a.textContent=["HOME","SERVICE","ABOUT US","CONTACT US"][i];
  a.onclick=()=>showSection(sec);

  li.appendChild(a);
  ul.appendChild(li);
});

// ===== SIDEBAR LINK ACTIONS =====
sideLinks.forEach((link,i)=>{ link.onclick=()=>showSection([homeSection,serviceSection,aboutSection,contactSection][i]); });

// ===== SIDEBAR SLIDE =====
let open=false;
toggleBtn.onclick=()=>{
  open=!open;
  sidebar.style.transform=open?"translateX(0)":"translateX(-100%)";
  contentWrapper.style.marginLeft=open?"200px":"0";
};

// ===== FOOTER =====
const footer=document.createElement("footer");
footer.textContent="Prepared by Me";
footer.style.cssText="padding:10px;background:#4CAF50;color:white;text-align:center;";
document.body.appendChild(footer);
