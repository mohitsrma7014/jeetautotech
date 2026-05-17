import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import Image from 'next/image';

import {
  Settings,
  Gauge,
  Zap,
  ShieldCheck,
  Factory,
  Cog
} from 'lucide-react';

const machinery = [

  {
    icon: Settings,

    title: 'CNC Turning Machines',

    description:
      'High precision turning machines for manufacturing precision turned components and automotive parts.',

    specs:
      'Precision Machining • Multi Operation • High Accuracy'
  },

  {
    icon: Gauge,

    title: 'CNC Machining Center',

    description:
      'Advanced machining facility for complex components and OEM applications.',

    specs:
      'Automotive Parts • CNC Milling • Precision Operations'
  },

  {
    icon: Zap,

    title: 'Cold Forging Facility',

    description:
      'Cold forged component production for strength, durability and dimensional consistency.',

    specs:
      'Cold Forging • High Strength Components'
  },

  {
    icon: ShieldCheck,

    title: 'Inspection & Quality Lab',

    description:
      'Inspection systems for dimensional verification and quality assurance.',

    specs:
      'Quality Control • Precision Checking'
  },

  {
    icon: Factory,

    title: 'Production Area',

    description:
      'Dedicated production section for automotive and industrial component manufacturing.',

    specs:
      'OEM Supply • Production Management'
  },

  {
    icon: Cog,

    title: 'Finishing & Dispatch',

    description:
      'Final inspection, packing and dispatch operations for customer delivery.',

    specs:
      'Inspection • Packing • Dispatch'
  }

];

const capabilities = [

  {
    label:'Products',

    value:'Precision Components'
  },

  {
    label:'Manufacturing',

    value:'CNC + Cold Forging'
  },

  {
    label:'Industry',

    value:'Automotive OEM'
  },

  {
    label:'Quality',

    value:'Inspection Systems'
  }

];

export default function InfrastructurePage(){

return(

<main className="min-h-screen bg-white">

<Navbar/>

{/* HERO */}

<section className="
pt-32
pb-20
bg-gradient-to-b
from-blue-50
to-white
">

<div className="
max-w-7xl
mx-auto
px-4
sm:px-6
lg:px-8
text-center
">

<h1 className="
text-5xl
lg:text-6xl
font-bold
text-slate-900
mb-6
">

Manufacturing

<span className="text-blue-600">

 Infrastructure

</span>

</h1>

<p className="
text-xl
text-slate-600
max-w-3xl
mx-auto
leading-relaxed
">

Jeet Autotech operates modern manufacturing facilities
for precision turned components,
CNC machining,
cold forged products
and automotive OEM solutions.

</p>

</div>

</section>

{/* HIGHLIGHTS */}

<section className="
py-20
relative
overflow-hidden
">

<div className="absolute inset-0">

<Image
src="/production-capacity.jpg"
alt="facility"
fill
className="object-cover brightness-50"
/>

</div>

<div className="
relative
z-10
max-w-7xl
mx-auto
px-4
grid
md:grid-cols-2
lg:grid-cols-4
gap-6
">

{capabilities.map((item,index)=>(

<div
key={index}

className="
bg-white/95
rounded-2xl
p-8
text-center
shadow-xl
backdrop-blur
"
>

<p className="
text-slate-500
mb-2
">

{item.label}

</p>

<p className="
text-2xl
font-bold
text-blue-600
">

{item.value}

</p>

</div>

))}

</div>

</section>

{/* FACILITY IMAGES */}

<section className="
py-20
bg-slate-50
">

<div className="
max-w-7xl
mx-auto
px-4
">

<h2 className="
text-4xl
font-bold
text-center
mb-16
text-slate-900
">

Manufacturing Facilities

</h2>

<div className="
grid
md:grid-cols-2
gap-8
">

{[
{
img:'/factory-floor.jpg',
title:'Production Floor',
sub:'Precision Manufacturing Area'
},

{
img:'/cnc-machinery.jpg',
title:'CNC Section',
sub:'Machining Facility'
},

{
img:'/quality-inspection.jpg',
title:'Inspection Lab',
sub:'Quality Assurance'
},

{
img:'/hero-industrial.jpg',
title:'Cold Forging',
sub:'Forging Operations'
}

].map((item,index)=>(

<div
key={index}
className="
relative
h-80
rounded-2xl
overflow-hidden
group
shadow-xl
"
>

<Image
src={item.img}
alt={item.title}
fill
className="
object-cover
group-hover:scale-110
transition
duration-500
"
/>

<div className="
absolute
inset-0
bg-black/40
"/>

<div className="
absolute
bottom-0
p-6
text-white
">

<h3 className="
text-2xl
font-bold
">

{item.title}

</h3>

<p>

{item.sub}

</p>

</div>

</div>

))}

</div>

</div>

</section>

{/* MACHINERY */}

<section className="
py-20
bg-white
">

<div className="
max-w-7xl
mx-auto
px-4
">

<h2 className="
text-4xl
font-bold
text-center
mb-16
">

Equipment &

<span className="text-blue-600">

 Technology

</span>

</h2>

<div className="
grid
md:grid-cols-2
lg:grid-cols-3
gap-8
">

{machinery.map((item,index)=>(

<div
key={index}

className="
bg-slate-50
rounded-2xl
p-8
hover:shadow-2xl
transition
group
"
>

<item.icon
className="
w-12
h-12
text-blue-600
mb-6
group-hover:scale-110
transition
"
/>

<h3 className="
text-xl
font-bold
mb-4
text-slate-900
">

{item.title}

</h3>

<p className="
text-slate-600
mb-4
leading-relaxed
">

{item.description}

</p>

<div className="
text-sm
text-blue-600
font-semibold
">

{item.specs}

</div>

</div>

))}

</div>

</div>

</section>

{/* PROCESS */}

<section className="
py-20
bg-slate-50
">

<div className="
max-w-5xl
mx-auto
px-4
">

<h2 className="
text-4xl
font-bold
text-center
mb-16
">

Manufacturing Process

</h2>

<div className="
bg-white
rounded-3xl
p-10
shadow-xl
space-y-10
">

{[
'Raw Material Procurement',

'Cold Forging Process',

'CNC Machining Operations',

'Inspection & Quality Checking',

'Final Packing & Dispatch'

].map((step,index)=>(

<div
key={index}
className="
flex
gap-6
items-start
"
>

<div className="
w-12
h-12
rounded-full
bg-blue-600
text-white
flex
items-center
justify-center
font-bold
">

{index+1}

</div>

<div>

<h3 className="
text-xl
font-bold
text-slate-900
">

{step}

</h3>

</div>

</div>

))}

</div>

</div>

</section>

<Footer/>

</main>

)

}