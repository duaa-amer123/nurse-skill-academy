export const folders = [
{ name:'أساسيات التمريض', img:'/folders/basics.jpg', keys:['أساسيات','مقدمة','أخلاقيات','تقييم'] },
{ name:'التشريح والعلوم الأساسية', img:'/folders/anatomy.jpg', keys:['تشريح','أحياء','كيمياء','مصطلحات','إحصاء','نمو'] },
{ name:'الباطني والجراحة والطوارئ', img:'/folders/internal.jpg', keys:['باطني','إسعاف','مركزة','مكثفة','جروح','طوارئ'] },
{ name:'الأمومة والطفولة', img:'/folders/mother.jpg', keys:['نساء','ولادة','أطفال','حديثي'] },
{ name:'الأدوية والتغذية', img:'/folders/drugs.jpg', keys:['أدوية','تغذية','عدوى','وبائيات'] },
{ name:'الصحة النفسية والمجتمع', img:'/folders/mental.jpg', keys:['مجتمع','نفسية','عقلية','مسنين','كبار','تلطيفية','تثقيف'] },
{ name:'الإدارة والبحث والتدريب', img:'/folders/admin.jpg', keys:['إدارة','قيادة','بحث','تدريب','بديل'] }
]
export function folderOf(c){
for (const f of folders) if (f.keys.some(k=>c.title.includes(k))) return f.name
return 'أساسيات التمريض'
}
