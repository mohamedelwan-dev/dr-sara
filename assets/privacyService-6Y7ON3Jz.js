import{r}from"./index-CExD48WB.js";const a={title_ar:"سياسة الخصوصية",title_en:"Privacy Policy",subtitle_ar:"ترحب منصة أ.د. سارة بنت عزيز الشهري بزوارها، وتلتزم بالمحافظة على خصوصية مستخدمي الموقع وسرية بياناتهم، وتوضح هذه السياسة آلية جمع المعلومات واستخدامها وحمايتها.",subtitle_en:"Prof. Sara Al-Shehri platform welcomes its visitors and is committed to preserving privacy and confidentiality, outlining data collection and protection mechanisms.",quote_ar:"خصوصيتكم تهمنا، ونلتزم بحمايتها والحفاظ عليها.",quote_en:"Your privacy matters to us, and we are committed to protecting and preserving it.",artwork_url:"/images/policy.png"},n=[{id:"default-sec-1",section_number:"01",title_ar:"أولاً: البيانات التي يتم جمعها",title_en:"First: Collected Data",content_ar:`قد يجمع الموقع بعض البيانات التي يقدمها المستخدم عند التسجيل أو التواصل، مثل:
• الاسم.
• البريد الإلكتروني.
• الجهة أو الجامعة.
• المعلومات التي يختار المستخدم إرسالها من خلال نماذج التواصل.

كما قد تُجمع بيانات تقنية تلقائيًا، مثل:
• عنوان بروتوكول الإنترنت (IP).
• نوع المتصفح.
• نظام التشغيل.
• الصفحات التي تمت زيارتها داخل الموقع.`,content_en:`The website may collect certain data provided by the user upon registration or contact, such as:
• Name.
• Email address.
• Organization or University.
• Information sent through contact forms.

Technical data may also be collected automatically, such as:
• IP address.
• Browser type.
• Operating system.
• Pages visited within the platform.`,icon:"ClipboardList",sort_order:1,is_active:!0},{id:"default-sec-2",section_number:"02",title_ar:"ثانياً: استخدام البيانات",title_en:"Second: Data Usage",content_ar:`تُستخدم البيانات للأغراض الآتية:
• الرد على الاستفسارات والمراسلات.
• تحسين تجربة استخدام الموقع.
• تطوير الخدمات والمحتوى العلمي.
• إرسال الإشعارات المتعلقة بالخدمات أو الأنشطة العلمية للموقع عند موافقة المستخدم.`,content_en:`Data is used for the following purposes:
• Responding to inquiries and correspondence.
• Improving user experience.
• Developing services and scientific content.
• Sending notifications regarding scientific activities with user consent.`,icon:"Target",sort_order:2,is_active:!0},{id:"default-sec-3",section_number:"03",title_ar:"ثالثاً: حماية المعلومات",title_en:"Third: Information Protection",content_ar:"يحرص الموقع على اتخاذ الإجراءات التقنية والتنظيمية المناسبة لحماية البيانات الشخصية من الوصول غير المصرح به أو الاستخدام أو الإفصاح غير المشروع.",content_en:"The platform takes appropriate technical and organizational measures to protect personal data from unauthorized access, use, or disclosure.",icon:"ShieldCheck",sort_order:3,is_active:!0},{id:"default-sec-4",section_number:"04",title_ar:"رابعاً: مشاركة البيانات",title_en:"Fourth: Data Sharing",content_ar:"لا يتم بيع أو مشاركة أو تأجير البيانات الشخصية لأي جهة خارجية، إلا إذا اقتضى ذلك التزام نظامي أو وافق المستخدم على ذلك صراحة.",content_en:"Personal data is not sold, shared, or rented to any third parties, unless required by legal obligations or explicitly consented to by the user.",icon:"Users",sort_order:4,is_active:!0},{id:"default-sec-5",section_number:"05",title_ar:"خامساً: تعديل السياسة",title_en:"Fifth: Policy Amendments",content_ar:"يحتفظ الموقع بحق تحديث سياسة الخصوصية عند الحاجة، ويصبح التعديل نافذًا بمجرد نشره في هذه الصفحة.",content_en:"The platform reserves the right to update this Privacy Policy as needed. Amendments become effective immediately upon publication on this page.",icon:"FileEdit",sort_order:5,is_active:!0}],c={async getPrivacyInfo(){try{const{data:e,error:t}=await r().from("site_settings").select("*").eq("key","privacy_info").eq("is_public",!0).maybeSingle();if(t)return console.warn("Error fetching privacy info, using defaults:",t),a;const i=e==null?void 0:e.value;return{...a,...i}}catch(e){return console.warn("Supabase not available, using default privacy info:",e),a}},async getPrivacySections(){try{const{data:e,error:t}=await r().from("privacy_sections").select("*").eq("is_active",!0).order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});return t?(console.warn("Error fetching privacy sections, using defaults:",t),n):e&&e.length>0?e:n}catch(e){return console.warn("Supabase not available, using default privacy sections:",e),n}},async getAllPrivacySectionsAdmin(){try{const{data:e,error:t}=await r().from("privacy_sections").select("*").order("sort_order",{ascending:!0}).order("created_at",{ascending:!0});if(t)throw t;return e??n}catch(e){return console.warn("Admin fetch error, returning defaults:",e),n}},async upsertPrivacyInfo(e){const{error:t}=await r().from("site_settings").upsert({key:"privacy_info",value:e,is_public:!0},{onConflict:"key"});if(t)throw t},async createPrivacySection(e){const{data:t,error:i}=await r().from("privacy_sections").insert(e).select("*").single();if(i)throw i;return t},async updatePrivacySection(e,t){const{data:i,error:o}=await r().from("privacy_sections").update({...t,updated_at:new Date().toISOString()}).eq("id",e).select("*").single();if(o)throw o;return i},async deletePrivacySection(e){const{error:t}=await r().from("privacy_sections").delete().eq("id",e);if(t)throw t}};export{a as D,n as a,c as p};
//# sourceMappingURL=privacyService-6Y7ON3Jz.js.map
