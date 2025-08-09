'use client'
import { notFound, useParams } from 'next/navigation'
import blog1 from "../../images/blog1.jpg"
import blog2 from "../../images/blog2.jpg"
import blog3 from "../../images/blog3.jpg"
import blog4 from "../../images/blog4.jpg"
import blog5 from "../../images/blog5.jpg"
import blog6 from "../../images/blog6.jpg"
import blog7 from "../../images/blog7.jpg"
import blog8 from "../../images/blog8.jpg"
import blog9 from "../../images/blog9.jpg"
import blog10 from "../../images/blog10.jpg"
import { StaticImageData } from 'next/image';
import { motion } from 'framer-motion'
 type BlogsPost = {
  id: number;
  title: string;
  shortdescription: string;
  views: string;
  comments: string;
  image:StaticImageData
  slug: string;
  detail:string
};
const shoeBlogPosts: BlogsPost[] = [
  {
    id: 1,
    title: "10 Must-Have Running Shoes for 2024",
    shortdescription: "Discover the top running shoe trends this year and find your perfect pair.",
    views: "15,342",
    comments: "87",
    image: blog1,
    slug: "must-have-running-shoes-2024",
    detail: `The running shoe industry has evolved dramatically in 2024 with new technologies. Nike's latest Air Zoom Pegasus 41 features revolutionary cushioning that adapts to your stride. Adidas has responded with their Ultraboost Light, 30% lighter than previous models. For trail runners, the Hoka Tecton X2 offers unmatched stability on rough terrain. Sustainability is big this year - check out Allbirds' new Dasher Mizzles made from sugarcane. Under Armour's Flow Velociti Wind 2 provides incredible energy return for competitive runners. Wide-footed runners will appreciate the New Balance Fresh Foam X 1080v12's spacious toe box. The Asics Gel-Nimbus 25 remains a top choice for marathon training with its plush comfort. Innovative lacing systems like on the Puma Deviate Nitro 2 make adjustments effortless. Recovery is crucial - the Brooks Ghost 15 now includes special foam to reduce muscle fatigue. For budget-conscious runners, the Reebok Floatride Energy 4 delivers premium features at half the price. The Saucony Endorphin Speed 3 uses a unique rocker design to propel you forward. Waterproof options like the On Cloudventure Waterproof perform well in all weather conditions. Minimalist runners will love the Altra Escalante 3 with its zero-drop platform. The Mizuno Wave Rider 27 features updated wave plate technology for smoother transitions. Many 2024 models now incorporate recycled materials without compromising performance. Specialized running stores offer gait analysis to help you find your perfect match. Consider rotating between 2-3 pairs to extend shoe life and work different muscle groups. The average lifespan of running shoes is 300-500 miles depending on your weight and running style. New antimicrobial linings help prevent odor in this year's models. Some brands now offer customization options for colors and fit preferences. Carbon fiber plates, once reserved for elite runners, are now in many mainstream models. The best shoes for you depend on your foot strike pattern (neutral, overpronation, etc.). Many 2024 releases feature wider color options to match personal style. Test shoes at the end of the day when your feet are slightly swollen for best fit. Look for models with reflective elements if you run in low-light conditions. The Nike ZoomX Invincible Run 3 offers maximum cushioning for injury-prone runners. Consider your typical running surface (road, track, trail) when selecting shoes. Break in new shoes gradually to avoid blisters and discomfort. Remember that the most expensive shoe isn't necessarily the best for your needs.`
  },
  {
    id: 2,
    title: "How to Clean Your Sneakers Like a Pro",
    shortdescription: "Step-by-step guide to keeping your favorite sneakers looking brand new.",
    views: "23,156",
    comments: "124",
    image: blog2,
    slug: "how-to-clean-sneakers",
    detail: `Start by removing laces and insoles - clean these separately for best results. Use a soft brush to remove dry dirt and debris from the upper material. For canvas shoes, create a mild soap solution with warm water and dish detergent. Leather sneakers require special cleaners to avoid damaging the material. A magic eraser works wonders on rubber soles to remove scuff marks. For stubborn stains on white sneakers, try a paste of baking soda and water. Always air dry shoes - never put them in the dryer as heat can warp them. Stuff shoes with paper towels or shoe trees to maintain shape while drying. For knit uppers, use a gentle toothbrush to avoid pulling threads. Disinfect the interior by spraying with a mix of water and white vinegar. Protect suede shoes with a waterproofing spray after cleaning. Remove yellowing from soles using hydrogen peroxide and sunlight. Store sneakers in a cool, dry place away from direct sunlight. Clean your sneakers regularly to prevent deep-set stains. Invest in a quality shoe cleaning kit with specialized brushes. For patent leather, use only products specifically designed for that material. Rotate between multiple pairs to extend time between cleanings. Address stains immediately before they have time to set. Know your materials - different sneaker parts require different cleaning approaches. For delicate embroidery or details, spot clean with a Q-tip. Remove odor by sprinkling baking soda inside overnight. Condition leather sneakers monthly to prevent cracking. Use a microfiber cloth for final polishing after cleaning. Avoid washing machines unless the manufacturer specifically recommends it. For tough mud stains, let them dry completely before brushing off. Protect colors by testing cleaners on inconspicuous areas first. Consider professional cleaning for expensive or limited-edition sneakers. Create a regular cleaning schedule based on how often you wear them. Store sneakers in breathable fabric bags, not plastic. Remember that proper care can double or triple your sneakers' lifespan.`
  },
  {
    id: 3,
    title: "The Ultimate Guide to Sustainable Footwear",
    shortdescription: "Eco-friendly shoe brands that don't compromise on style or comfort.",
    views: "9,876",
    comments: "56",
    image: blog3,
    slug: "sustainable-footwear-guide",
    detail: `Sustainable footwear is no longer a niche market - major brands are going green. Look for shoes made from recycled materials like plastic bottles or fishing nets. Allbirds pioneered the use of merino wool and sugarcane-based foam. Vegan leather options have improved dramatically in quality and durability. Some brands now offer take-back programs to recycle old shoes. Natural materials like cork, hemp, and bamboo are becoming popular alternatives. Consider the entire lifecycle - from production to disposal - when evaluating sustainability. Timberland's Earthkeepers line uses recycled rubber and organic cotton. Patagonia's footwear line reflects their commitment to environmental responsibility. Veja sneakers combine fair trade materials with transparent production practices. Look for certifications like Bluesign or OEKO-TEX that verify eco-friendly claims. Some companies are experimenting with mushroom-based leather alternatives. Sustainable doesn't mean uncomfortable - new technologies provide excellent support. Repairability is key - shoes designed to be resoled reduce waste. The carbon footprint includes shipping - consider locally made options. Water-based adhesives are replacing toxic glues in shoe manufacturing. Some brands now disclose their factories and material sources publicly. Second-hand and vintage shoes are the ultimate in sustainable fashion. Look for minimal, recyclable packaging when purchasing new shoes. Natural dyes reduce chemical runoff compared to traditional dying processes. Companies like Rothy's make shoes entirely from recycled plastic water bottles. Consider the working conditions of those making the shoes as part of sustainability. Some innovative brands are creating shoes designed to biodegrade safely. The running shoe industry is leading in sustainable performance footwear. Leather alternatives made from pineapple leaves (Piñatex) show great promise. Look for brands that offset their carbon emissions through environmental projects. Sustainable shoes now come in all styles from dress shoes to hiking boots. The price premium for sustainable shoes is decreasing as technology improves. Care matters - properly maintaining shoes extends their life and reduces waste. Every sustainable purchase helps drive more innovation in the industry.`
  },
  {
    id: 4,
    title: "Basketball Shoes: Performance vs. Style",
    shortdescription: "What to look for when choosing basketball shoes for different needs.",
    views: "12,543",
    comments: "43",
    image: blog4,
    slug: "basketball-shoes-performance-vs-style",
    detail: `Modern basketball shoes must balance cutting-edge performance with streetwear appeal. Ankle support remains crucial - look for high-top designs with proper cushioning. Nike's Air Jordan line continues to dominate both on-court and fashion circles. Traction patterns vary - herringbone works well on clean courts while translucent soles grip dusty floors. Lightweight materials like Flyknit reduce fatigue during long games. Cushioning technologies like Adidas' Boost provide energy return for explosive jumps. Consider your position - guards need responsive shoes, centers need stability. Many pro players now have signature shoes tailored to their playing style. Off-court, basketball shoes have become fashion statements with limited editions. Retro models like the Reebok Question or Nike Air Force 1 remain popular. Breathability is key to prevent overheating during intense games. The best performance shoes often sacrifice some aesthetics for function. Custom orthotics may require shoes with removable insoles. Outdoor basketball requires more durable outsoles than indoor-only shoes. Some brands offer personalization options for team colors or personal flair. The midsole is the heart of a basketball shoe's performance capabilities. Break-in periods vary - some shoes feel great immediately, others need time. Consider the weight - lighter isn't always better depending on your play style. The right fit should allow for some toe room without heel slippage. High-end basketball shoes often incorporate carbon fiber shank plates. Many players maintain separate shoes for games and practices to extend lifespan. The resale market for rare colorways can reach thousands of dollars. Proper lacing techniques can enhance both fit and performance. Some modern designs feature adaptive fit systems that tighten during play. Basketball shoes typically last 3-6 months with regular competitive play. The best shoes for you depend on your foot shape and movement patterns. Many brands now offer women-specific basketball shoe designs. Off-court wear affects cushioning - reserve performance shoes for the court. Consider the climate - mesh uppers help in hot, humid environments. Ultimately, the best basketball shoe is one that helps you play your best while looking good.`
  },
  {
    id: 5,
    title: "Why Comfortable Work Shoes Matter",
    shortdescription: "How the right work shoes can improve your productivity and health.",
    views: "8,921",
    comments: "32",
    image: blog5,
    slug: "comfortable-work-shoes",
    detail: `The average person walks 4 miles during an 8-hour workday - shoes matter. Poor footwear can lead to chronic back pain and joint issues over time. Look for shoes with arch support matching your foot type (neutral, flat, etc.). Slip-resistant soles are crucial for restaurant and healthcare workers. Memory foam insoles adapt to your foot shape for personalized comfort. Breathable materials prevent sweat and odor in long shifts. Nurses often benefit from clogs with rocker soles that reduce fatigue. The right work shoes can improve posture and reduce muscle strain. For standing desks, cushioned shoes are better than going barefoot. Retail workers should look for shoes with shock-absorbing heels. Construction sites require safety toes without sacrificing comfort. Teachers who move between classrooms need supportive walking shoes. Office workers can opt for dressier styles with hidden comfort tech. Restaurant workers need waterproof shoes that are easy to clean. Proper fit accounts for slight foot swelling that occurs during the day. Rotate between two pairs to allow shoes to fully dry between wears. Look for shoes with wide toe boxes to prevent bunions and hammertoes. Orthotic-friendly designs accommodate custom inserts if needed. Break in new work shoes gradually before wearing them full-time. The best work shoes maintain comfort through an entire shift, not just initially. Some jobs may qualify for tax deductions for specialized footwear. Consider your workplace temperature - insulation matters in cold environments. Anti-fatigue mats complement good shoes but don't replace them. Replace work shoes every 6-12 months as cushioning breaks down. Look for seamless interiors to prevent blisters during long wear. Some brands now offer work shoes with antimicrobial treatments. Proper work shoes can reduce absenteeism from foot-related pain. Employers are increasingly recognizing footwear as part of workplace wellness. Investing in quality work shoes pays off in health benefits and durability. Comfortable feet lead to better focus, productivity, and job satisfaction.`
  },
  {
    id: 6,
    title: "The History of Iconic Sneaker Designs",
    shortdescription: "From Air Jordans to Stan Smiths - the stories behind legendary sneakers.",
    views: "18,765",
    comments: "98",
    image: blog6,
    slug: "history-iconic-sneakers",
    detail: `The Converse All-Star (1917) was the first basketball shoe, later worn by Chuck Taylor. Adidas Stan Smiths (1965) were originally tennis shoes named after the champion. Nike's Waffle Trainer (1974) was inspired by a waffle iron - creating the modern running shoe. The Air Jordan 1 (1985) revolutionized sports marketing despite NBA bans. Reebok's Pump (1989) introduced customizable fit with its inflation system. Nike Air Max (1987) showcased visible air cushioning for the first time. The Adidas Superstar (1969) became hip-hop's favorite in the 1980s. Vans' checkerboard slip-ons gained fame through 1980s skate culture. The Nike Dunk (1985) transitioned from college basketball to skateboarding icon. New Balance 574 (1988) bridged performance and casual wear perfectly. Air Force 1 (1982) was the first basketball shoe with Nike Air technology. Puma Suede (1968) became associated with breakdancing and street culture. The Reebok Classic Leather (1983) defined 80s aerobics fashion. Nike Cortez (1972) gained fame through Forrest Gump and LA gang culture. Adidas Sambas (1950) transitioned from soccer to global casual wear. Converse Jack Purcell (1935) were badminton shoes before becoming fashion staples. The Nike Terminator (1985) was Georgetown University's team shoe. ASICS Gel-Lyte III (1991) introduced split-tongue design for better fit. Fila Disruptor (1990s) made chunky soles fashionable before their recent revival. Air Jordan XI (1995) combined patent leather with performance - MJ's favorite. Nike Mag (1989) gained fame from Back to the Future before becoming reality. Yeezy Boost (2015) changed sneaker culture through Kanye West's influence. The Nike SB Dunk (2002) brought limited editions and collaborations to skate shoes. Balenciaga Triple S (2017) pioneered the luxury "dad shoe" trend. Off-White's collaborations brought deconstruction to mainstream sneakers. Retro reissues allow new generations to experience classic designs. Sneaker museums and archives preserve these cultural artifacts. Limited editions and collaborations drive today's sneaker hype. Iconic sneakers often reflect their era's sports, music, and fashion. The stories behind these shoes are as important as their designs.`
  },
  {
    id: 7,
    title: "Winter Boot Buying Guide: What to Consider",
    shortdescription: "Key features to look for when shopping for winter boots this season.",
    views: "11,234",
    comments: "67",
    image: blog7,
    slug: "winter-boot-buying-guide",
    detail: `Temperature rating matters - match boots to your typical winter conditions. Look for waterproof membranes like Gore-Tex for wet snow conditions. Insulation types vary - Thinsulate is lightweight while shearling provides natural warmth. Good traction is crucial - Vibram Arctic Grip soles perform well on ice. Consider height - ankle boots suit cities while knee-high works for deep snow. Removable liners allow for drying and customization of warmth. Seam-sealed construction prevents water penetration at critical points. Look for boots with wide toe boxes to accommodate thick socks. Reflective elements improve visibility during short winter days. Weight matters - lighter boots reduce fatigue during extended wear. Some boots feature built-in gaitersto keep snow out of the top. For extreme cold, look for boots with removable felt liners. Quality winter boots should maintain warmth even when stationary. Consider your activity - snow boots differ from winter hiking boots. Leather boots require regular treatment to maintain water resistance. Synthetic materials often provide better waterproofing at lower weights. Test flexibility - boots should allow natural foot movement. Look for moisture-wicking liners to keep feet dry from sweat. Some brands offer temperature ratings down to -40°F/-40°C. Adjustable features like laces or buckles help customize fit over thick socks. Consider boot width - some run narrow and may require sizing up. Rubber bottoms prevent heat loss through conduction with cold ground. For urban use, look for styles that transition well indoors. Insulated insoles provide an extra layer of protection from cold. Check for quality stitching that won't unravel in harsh conditions. Some boots feature special technology to prevent ice buildup on soles. Consider ease of removal - some designs are difficult to take off when wet. Look for reinforced toes and heels for durability in winter conditions. Proper winter boots should keep feet warm for at least 30 minutes when stationary. Investing in quality winter boots prevents frostbite and keeps you active all season.`
  },
  {
    id: 8,
    title: "Are Expensive Shoes Worth the Price?",
    shortdescription: "We break down when premium footwear is justified and when it's not.",
    views: "14,678",
    comments: "112",
    image: blog8,
    slug: "expensive-shoes-worth-it",
    detail: `Luxury materials like full-grain leather justify higher prices through durability. Handcrafted shoes using traditional methods command premium prices. Performance shoes with cutting-edge technology often warrant their cost. The "price per wear" calculation makes some expensive shoes reasonable investments. Designer collaborations add fashion premium beyond functional value. Some expensive shoes maintain resale value, especially limited editions. Specialized footwear (e.g., mountaineering boots) requires expensive features. Custom-fit shoes solve unique fit problems mass-market can't address. High-end dress shoes often outlast cheaper alternatives when properly cared for. Certain professions justify expensive shoes for health and performance reasons. The law of diminishing returns applies - $500 shoes aren't 10x better than $50. Brand prestige and exclusivity drive prices beyond functional value. Some expensive technologies (like carbon fiber plates) do enhance performance. Ethical production and fair wages contribute to higher price points. Niche markets (like wide or narrow sizes) often cost more due to lower volumes. Certain expensive shoes offer unique comfort technologies worth the premium. The "halo effect" makes us perceive expensive shoes as better regardless of actual quality. Investment in proper footwear can prevent costly foot problems later. Some pricey shoes use rare or innovative materials that justify cost. The psychological boost from wearing premium shoes can be valuable to some. Many mid-priced shoes offer 90% of the benefits at half the cost of luxury brands. Consider total cost of ownership - some expensive shoes last much longer. Special features like orthopedic support may warrant higher prices. The hype around limited releases artificially inflates some sneaker prices. Certain expensive shoes are essentially wearable art rather than practical footwear. Try on expensive shoes before buying - the difference isn't always noticeable. Some premium brands invest heavily in research and development. The environmental cost of cheap shoes may make expensive, durable ones more ethical. Your personal use case determines whether premium features are worth it. Ultimately, value is subjective - what's worth it to one person may not be to another.`
  },
  {
    id: 9,
    title: "How to Choose the Right Shoe Size Every Time",
    shortdescription: "Avoid returns and discomfort with our comprehensive sizing guide.",
    views: "20,456",
    comments: "145",
    image: blog9,
    slug: "choose-right-shoe-size",
    detail: `Measure both feet at the end of the day when they're slightly swollen. Size to your larger foot - most people have one foot slightly bigger. Use a Brannock device for the most accurate measurements. Consider width as well as length - many foot problems stem from narrow shoes. There should be about a thumb's width (1/2") between longest toe and shoe end. Sizing varies by brand - always check each company's specific size chart. Different shoe types require different fits (running vs dress vs boots). Your shoe size can change with age, weight fluctuations, and pregnancy. Socks matter - measure feet with the socks you'll typically wear. Children's feet grow about 1/2 size every 3-4 months until teens. European sizes are more consistent than US sizes between brands. Some running shoes benefit from sizing up 1/2 size for foot expansion. Arch length (not just foot length) determines proper shoe fit. Heel slippage under 1/4" is normal in new athletic shoes. Consider orthotics or inserts when sizing - they take up space. Width letters (D, E, EE) vary between men's and women's sizing. Online shopping? Look for retailers with free return shipping. Some brands offer half and even quarter sizes for perfect fit. Feet spread with age - many adults need wider sizes than in youth. Temperature affects fit - feet swell in heat, shrink slightly in cold. Trace your foot on paper and measure for at-home sizing. The ball of your foot should align with the shoe's widest part. Walk in shoes before buying to test for pressure points. Children's shoes should have growing room but not be oversized. Some materials (like leather) stretch while others remain rigid. Consider both US and CM measurements for international brands. Specialty stores often provide more accurate fitting than self-measurement. Your "true size" may differ from what you've been wearing for years. Properly fitted shoes should feel good immediately, no break-in needed. Remember that comfort is personal - numbers guide but don't dictate perfect fit.`
  },
  {
    id: 10,
    title: "The Best Shoes for Travel in 2024",
    shortdescription: "Our top picks for comfortable, versatile shoes perfect for globetrotters.",
    views: "16,789",
    comments: "92",
    image: blog10,
    slug: "best-travel-shoes-2024",
    detail: `The ideal travel shoe combines comfort, versatility, and packability. Allbirds Tree Dashers work for both city walking and light hikes. Slip-on styles like Cole Haan Zerogrand speed up airport security. Look for shoes with hidden elastic panels for all-day comfort. Rothy's flats pack flat and are machine washable for easy care. Waterproof options like Vessi Everyday Sneakers handle unexpected rain. Merrell's Jungle Moc combines support with easy on/off functionality. For business travel, Cole Haan's Grand line offers dressy comfort. Compression packing shoes save space in luggage for frequent flyers. The Nike Free RN Flyknit provides barefoot-like flexibility for long walks. Consider climate - mesh uppers for hot destinations, closed for cold. Some travel shoes now feature anti-microbial treatments to prevent odor. Ecco's Soft series offers premium leather with exceptional cushioning. For adventure travel, Salomon's X Ultra series handles rough terrain. Packable ballet flats from Tieks fit in a purse for outfit changes. The Adidas Ultraboost remains a top choice for marathon walkers. Look for soles that transition well from outdoor cobblestones to museum floors. Some brands now offer travel shoes with built-in compression socks. Two-shoe systems (walking shoe + compact dress shoe) work for most trips. Memory foam insoles adapt to your feet during long travel days. Lightweight designs prevent fatigue during extended sightseeing. Slip-resistant soles are crucial for cruise ships and wet cities. Consider shoes that match multiple outfits to minimize packing. Some travel shoes now feature RFID-blocking pockets in the tongue. Breathable materials prevent sweat in tropical destinations. The Oofos recovery shoe is perfect for post-hike relaxation. For winter travel, Blundstone boots work in snow and city alike. Some airlines allow wearing bulky shoes to save luggage space. Breaking in shoes before trips prevents blisters during vacations. The perfect travel shoe depends on your destination, activities, and personal style.`
  }
];
export default function ExampleClientComponent() {
  const params = useParams<{ slug: string }>()
 const content=shoeBlogPosts.find((blog)=>blog.slug===params.slug)

 if(!content){
  return notFound
 }
  return (
    <div className='px-4 py-4 mx-auto'>
<h1 className='font-medium tracking-wide text-balance bold text-blue-700 text-xl sm:text-2xl md:text-3xl lg:text-4xl text-center md:text-start mx-auto'>{content.title}</h1>
<motion.div 
className='w-full h-1/2'>
  {/* <Image src={content.image} alt="Image" className='object-cover scale-100 hover:scale-105 transition-transform duration-300 ease-in 
    mt-6 mx-auto px-2 py-2'/> */}
  <p className='text-lg  font-normal px-2 py-2 text-balance text-slate-600'>{content.detail}</p>

</motion.div>
    </div>
  )
}