import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line, AreaChart, Area
} from "recharts";

/* ── palette ─────────────────────────────────────────────── */
const C1="#2C98A0",C2="#38B2A3",C3="#4CC8A3",C4="#87D8A5",C5="#89E8AC",C6="#B0F2BC";
const INK="#1C3532",PAPER="#F0FAF8",CARD="#FFFFFF",LINE="#C6E8E3";
const CORAL="#E8534A",AMBER="#E8A020",GRAD=`linear-gradient(135deg,${C1} 0%,${C3} 55%,${C4} 100%)`;
const PALETTE=[C1,C3,CORAL,C4,"#2E86DE",C2,AMBER,"#1A7A85",C5,"#0E8C99"];
const NOW_M=new Date().getMonth(), NOW_Y=new Date().getFullYear();

/* ── localStorage helpers ────────────────────────────────── */
const LS_KEY="budget_app_v4";
const lsLoad=()=>{try{const d=localStorage.getItem(LS_KEY);return d?JSON.parse(d):null;}catch{return null;}};
const lsSave=(data)=>{try{localStorage.setItem(LS_KEY,JSON.stringify(data));}catch{}};

/* ── translations ────────────────────────────────────────── */
const TR={
  ar:{
    dir:"rtl",locale:"ar-EG",
    fontBody:"'IBM Plex Sans Arabic',sans-serif",fontHead:"'Cairo',sans-serif",
    months:["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"],
    appTitle:"دفتر الحسابات الشهري",
    tabs:["الدخل","المصاريف","الأقساط","الاستثمار","🎯 الأهداف","ملخص السنة"],
    monthIncome:"دخل الشهر",monthSpending:"مصاريف الشهر",monthInst:"أقساط الشهر",netBalance:"الصافي",
    currency:"ج.م",perMonth:"ج.م/شهر",now:"← الآن",
    overBudgetBy:v=>`تعدّيت الميزانية بـ ${v} ج.م.`,catOver:n=>`"${n}" زاد عن حده. `,
    negativeNet:v=>`⛔ التزاماتك أكبر من دخلك بـ ${v} ج.م — بتصرف من مدخراتك.`,
    addExpense:"إضافة مصروف",descPh:"الوصف",amountPh:"المبلغ بالجنيه",
    add:"إضافة",save:"حفظ",cancel:"إلغاء",delete:"حذف",edit:"تعديل",addCat:"+ فئة",addBtn:"+ إضافة",
    descErr:"اكتب وصف.",amtErr:"المبلغ لازم أكبر من صفر.",
    breakdown:"توزيع المصاريف",noExpensesIn:m=>`لسه مفيش مصاريف في ${m}`,
    catBudgets:m=>`ميزانية ${m}`,namePh:"الاسم",budgetPh:"الميزانية",
    exportExcel:"⬇ Excel",exportPDF:"🖨 PDF",
    expensesOf:m=>`مصاريف ${m}`,
    incomeTitle:"مصادر الدخل",
    incomeTypes:["مرتب","فري لانس","إيجار عقار","أرباح شهرية","عائد شهادة","عمولات","أخرى"],
    incomeNamePh:"الاسم",incomeAmountPh:"المبلغ الشهري ج.م",
    recurring:"متكرر",oneTime:"مرة واحدة",
    totalMonthIncome:"إجمالي الدخل",incomeSources:"المصادر",recurringIncome:"دخل ثابت",
    noIncome:"لسه مضفتش مصادر دخل.",startsFrom:"يبدأ من",
    instTitle:"الأقساط والديون",instTotalMonth:"إجمالي الأقساط",instCount:"الالتزامات",totalDebt:"إجمالي الديون",
    instNamePh:"الاسم",monthlyPh:"القسط الشهري ج.م",totalMonthsPh:"إجمالي الشهور",paidMonthsPh:"شهور مدفوعة",
    instTypes:["قرض","كريديت كارد","تقسيط","سلفة"],
    dueIn:m=>`مستحق ${m}`,remaining:"متبقي",paidM:"شهر مدفوع",remainM:"شهر متبقي",
    started:"بدأ",paidBtn:"✓ دفعت القسط",
    invTitle:"الشهادات والاستثمارات",
    totalInvested:"إجمالي المستثمر",expectedReturn:"العائد المتوقع",invCount:"الاستثمارات",
    invTypes:["شهادة ادخار","وديعة","أسهم","صناديق","عقار","ذهب"],
    principalPh:"المبلغ ج.م",ratePh:"العائد السنوي %",durationPh:"المدة (شهور)",
    monthlyReturn:"عائد شهري",annualReturn:"العائد السنوي",totalReturn:"إجمالي العائد",endsAt:"تنتهي",
    startedF:"بدأت",ofDuration:"من المدة",totalMonthsLbl:"شهر",
    yearSummary:y=>`دخل ومصاريف ${y}`,expensesKey:"مصاريف",instKey:"أقساط",incomeKey:"دخل",
    catDefaults:["سكن وإيجار","أكل وبقالة","مواصلات","فواتير","ترفيه","متفرقات"],
    langBtn:"EN",
    bankTitle:"🏦 الحسابات البنكية",addBank:"+ إضافة بنك",
    bankNamePh:"اسم البنك",bankBalancePh:"الرصيد الحالي ج.م",
    totalBankBalance:"إجمالي الأرصدة",bankCount:"الحسابات",nobanks:"لسه مضفتش حسابات.",
    egyptBanks:["البنك الأهلي","بنك مصر","CIB","الإسكندرية","QNB","فيصل الإسلامي","HSBC","محفظة إلكترونية","أخرى"],
    // Net Worth
    netWorthTitle:"💎 صافي الثروة",totalCash:"إجمالي النقدية",totalDebtsLbl:"إجمالي الديون",netWorth:"صافي الثروة",
    // Recurring
    recurringTitle:"🔁 المصاريف المتكررة",addRecurring:"+ إضافة متكرر",
    freqTypes:["يومي","أسبوعي","شهري","سنوي"],
    freqLabels:["يومي","أسبوعي","شهري","سنوي"],
    noRecurring:"لسه مضفتش مصاريف متكررة.",startDate:"تاريخ البدء",endDate:"تاريخ الانتهاء (اختياري)",
    active:"نشط",inactive:"متوقف",
    // Savings Rate
    savingsTitle:"💰 معدل الادخار",savingsAmount:"المدخرات",savingsRate:"نسبة الادخار",
    // Comparison
    compTitle:"📊 مقارنة الشهر بالسابق",prevMonth:"الشهر السابق",vsLast:"مقارنة بـ",
    incDiff:"فرق الدخل",expDiff:"فرق المصاريف",savDiff:"فرق المدخرات",
    // Search
    searchPh:"ابحث في المصاريف...",filterCat:"كل الفئات",filterAll:"الكل",
    amountFrom:"من",amountTo:"إلى",clearFilters:"مسح الفلاتر",
    ofTotal:"من الإجمالي",
    // Goals
    goalsTab:"🎯 الأهداف",goalsTitle:"الأهداف المالية",addGoal:"+ هدف جديد",
    goalName:"اسم الهدف",goalTarget:"المبلغ المستهدف",goalSaved:"المدخر حتى الآن",
    goalDate:"تاريخ الهدف (اختياري)",goalNotes:"ملاحظات",goalPriority:"الأولوية",goalStatus:"الحالة",
    priorities:["عالي 🔴","متوسط 🟡","منخفض 🟢"],prioColors:["#E8534A","#E8A020","#4CC8A3"],
    goalStatuses:["نشط","مكتمل ✅","متوقف"],
    goalProgress:"التقدم",goalRemaining:"المتبقي",goalEstimate:"وقت الاكتمال المتوقع",
    allocate:"إضافة مدخرات",allocPh:"المبلغ",noGoals:"لسه مضفتش أهداف. ابدأ بهدفك الأول! 🎯",
    moToComplete:m=>`~${m} شهر`,
    // Notifications
    notifBell:"الإشعارات",notifEmpty:"لا توجد إشعارات 👍",dismissAll:"مسح الكل",
    notifBudget80:(n,p)=>`⚠️ "${n}" وصلت ${p}% من الميزانية`,
    notifBudgetOver:(n,v)=>`🚨 "${n}" تجاوز الحد بـ ${v} ج.م`,
    notifBankLow:(n,v)=>`⚠️ رصيد "${n}" منخفض: ${v} ج.م`,
    notifGoal25:n=>`🎯 "${n}" وصل 25% ✨`,
    notifGoal50:n=>`🎯 "${n}" وصل 50% 🔥`,
    notifGoal75:n=>`🎯 "${n}" وصل 75% 💪`,
    notifGoalDone:n=>`🎉 تهانينا! هدف "${n}" اكتمل!`,
    notifSavLow:(a,tg)=>`💡 معدل ادخارك ${a}% أقل من هدفك ${tg}%`,
    savingsTarget:"هدف الادخار %",minBankAlert:"أدنى رصيد للتنبيه",notifSettings:"إعدادات التنبيهات",
    // Cash vs Bank
    payMethod:"طريقة الدفع",pmCash:"💵 نقدي",pmDebit:"💳 بطاقة خصم",pmCredit:"🏦 كريديت كارد",pmTransfer:"↗️ تحويل بنكي",pmWallet:"📱 محفظة إلكترونية",
    pmLabels:["💵 نقدي","💳 بطاقة خصم","🏦 كريديت كارد","↗️ تحويل بنكي","📱 محفظة إلكترونية"],
    selectBank:"اختر البنك",bankRequired:"اختر البنك لطريقة الدفع دي",
    cashBalance:"💵 الرصيد النقدي",setCashBal:"تحديث الرصيد النقدي",cashBalPh:"الرصيد النقدي ج.م",
    pmBreakdown:"توزيع طرق الدفع",totalLiquid:"إجمالي السيولة",
    // Analytics
    analyticsTitle:"📊 التحليلات السنوية",
    avgMonthSpend:"متوسط الصرف الشهري",avgMonthInc:"متوسط الدخل الشهري",
    highSpendMonth:"أعلى شهر مصاريف",highIncMonth:"أعلى شهر دخل",
    topExpCat:"أكبر فئة مصاريف",topIncSrc:"أكبر مصدر دخل",
    totYearSav:"مدخرات السنة",yearSavRate:"نسبة الادخار السنوية",
    monthlyTrend:"الاتجاه الشهري",netWorthGrowth:"نمو صافي الثروة",
    incVsExp:"الدخل مقابل المصاريف",catRanking:"تصنيف الفئات",
    noData:"لا توجد بيانات كافية للتحليل",
    // Backup & Restore
    backupTitle:"💾 النسخ الاحتياطي والاستعادة",
    exportJSON:"⬇ تصدير JSON",importJSON:"⬆ استيراد JSON",
    backupDesc:"احفظ كل بياناتك في ملف JSON أو استعد من نسخة سابقة",
    backupVersion:"إصدار البيانات",backupDate:"تاريخ النسخة",
    importConfirm:"هيتم استبدال كل البيانات الحالية بالبيانات الجديدة. هل أنت متأكد؟",
    importSuccess:"✅ تم استيراد البيانات بنجاح!",importErr:"❌ ملف غير صالح أو تالف",
    importValidating:"جاري التحقق...",
    backupInclude:"البيانات المحفوظة",
    showBackup:"💾 نسخ احتياطي",
    // Onboarding
    obWelcomeTitle:"مرحباً بك! 🎉",obWelcomeSub:"خلينا نساعدك تتحكم في أموالك من أول يوم",obStart:"نبدأ؟",
    obSkip:"تخطى كل ده",obNext:"التالي ←",obBack:"→ رجوع",obDone:"ابدأ الاستخدام 🚀",
    obSteps:["الدخل","البنوك","الميزانية","هدف أول","مصروف أول"],
    obStep1Title:"كام دخلك الشهري؟",obStep1Sub:"ضيف مصدر دخلك الأساسي — ممكن تضيف أكتر بعدين",obStep1Tip:"💡 معرفة دخلك هي الخطوة الأولى للتخطيط المالي",
    obStep2Title:"عندك حسابات بنكية؟",obStep2Sub:"ضيف البنوك اللي بتستخدمها — مش لازم تضيف كلهم دلوقتي",obStep2Tip:"💡 ضيف برصيدهم الفعلي عشان تتابع سيولتك بدقة",
    obStep3Title:"حدد ميزانيتك الشهرية",obStep3Sub:"كام عايز تصرف على كل فئة؟ القيم دي مجرد اقتراح — غيرها كما تشاء",obStep3Tip:"💡 الميزانية الواقعية أفضل من المثالية",
    obStep4Title:"إيه حلمك المالي؟",obStep4Sub:"حدد هدف ادخار أول — شقة، سيارة، سفر، أي حاجة!",obStep4Tip:"💡 الهدف المحدد بيحفزك تلتزم بالميزانية",
    obStep5Title:"أضف أول مصروف",obStep5Sub:"سجّل مصروف حقيقي دفعته النهارده أو امبارح",obStep5Tip:"💡 التسجيل اليومي بيفرق — حتى المصاريف الصغيرة بتتراكم",
    obSkipStep:"تخطى الخطوة دي",
    // Empty states
    esIncome:"لسه مضفتش مصادر دخل",esIncomeAction:"ضيف أول مصدر دخل →",
    esExpenses:"لسه مفيش مصاريف الشهر ده",esExpensesAction:"سجّل أول مصروف →",
    esBanks:"لسه مضفتش حسابات بنكية",esBanksAction:"أضف أول حساب →",
    esGoals:"لسه مضفتش أهداف مالية",esGoalsAction:"حدد هدفك الأول →",
    esInstallments:"لسه مضفتش أقساط أو ديون",
    esInvestments:"لسه مضفتش استثمارات",
  },
  en:{
    dir:"ltr",locale:"en-US",
    fontBody:"'Inter',sans-serif",fontHead:"'Sora',sans-serif",
    months:["January","February","March","April","May","June","July","August","September","October","November","December"],
    appTitle:"Monthly Money Tracker",
    tabs:["Income","Expenses","Installments","Investments","🎯 Goals","Year Summary"],
    monthIncome:"Month income",monthSpending:"Month spending",monthInst:"Month installments",netBalance:"Net",
    currency:"EGP",perMonth:"EGP/mo",now:"← Now",
    overBudgetBy:v=>`Over budget by ${v} EGP.`,catOver:n=>`"${n}" is over limit. `,
    negativeNet:v=>`⛔ Commitments exceed income by ${v} EGP — spending from savings.`,
    addExpense:"Add expense",descPh:"Description",amountPh:"Amount in EGP",
    add:"Add",save:"Save",cancel:"Cancel",delete:"Delete",edit:"Edit",addCat:"+ Category",addBtn:"+ Add",
    descErr:"Write a description.",amtErr:"Amount must be positive.",
    breakdown:"Spending breakdown",noExpensesIn:m=>`No expenses in ${m} yet`,
    catBudgets:m=>`${m} budgets`,namePh:"Name",budgetPh:"Budget",
    exportExcel:"⬇ Excel",exportPDF:"🖨 PDF",
    expensesOf:m=>`${m} expenses`,
    incomeTitle:"Income sources",
    incomeTypes:["Salary","Freelance","Rental","Monthly profits","Certificate","Commissions","Other"],
    incomeNamePh:"Name",incomeAmountPh:"Monthly amount EGP",
    recurring:"Recurring",oneTime:"One-time",
    totalMonthIncome:"Total income",incomeSources:"Sources",recurringIncome:"Fixed income",
    noIncome:"No income sources yet.",startsFrom:"Starts from",
    instTitle:"Installments & Debts",instTotalMonth:"Month installments",instCount:"Commitments",totalDebt:"Total debt",
    instNamePh:"Name",monthlyPh:"Monthly payment EGP",totalMonthsPh:"Total months",paidMonthsPh:"Months paid",
    instTypes:["Loan","Credit card","Installment","Personal loan"],
    dueIn:m=>`Due in ${m}`,remaining:"Remaining",paidM:"months paid",remainM:"months left",
    started:"Started",paidBtn:"✓ Paid this month",
    invTitle:"Certificates & Investments",
    totalInvested:"Total invested",expectedReturn:"Expected return",invCount:"Investments",
    invTypes:["Savings certificate","Deposit","Stocks","Mutual funds","Real estate","Gold"],
    principalPh:"Amount EGP",ratePh:"Annual return %",durationPh:"Duration (months)",
    monthlyReturn:"Monthly return",annualReturn:"Annual return",totalReturn:"Total return",endsAt:"Ends",
    startedF:"Started",ofDuration:"of duration",totalMonthsLbl:"months",
    yearSummary:y=>`${y} income & spending`,expensesKey:"Expenses",instKey:"Installments",incomeKey:"Income",
    catDefaults:["Housing","Food","Transport","Bills","Entertainment","Miscellaneous"],
    langBtn:"عربي",
    bankTitle:"🏦 Bank Accounts",addBank:"+ Add Bank",
    bankNamePh:"Bank name",bankBalancePh:"Current balance EGP",
    totalBankBalance:"Total balance",bankCount:"Accounts",nobanks:"No bank accounts yet.",
    egyptBanks:["National Bank","Banque Misr","CIB","Alex Bank","QNB","Faisal Islamic","HSBC","Digital Wallet","Other"],
    netWorthTitle:"💎 Net Worth",totalCash:"Total Cash",totalDebtsLbl:"Total Debts",netWorth:"Net Worth",
    recurringTitle:"🔁 Recurring Expenses",addRecurring:"+ Add Recurring",
    freqTypes:["Daily","Weekly","Monthly","Yearly"],
    freqLabels:["Daily","Weekly","Monthly","Yearly"],
    noRecurring:"No recurring expenses yet.",startDate:"Start date",endDate:"End date (optional)",
    active:"Active",inactive:"Paused",
    savingsTitle:"💰 Savings Rate",savingsAmount:"Savings",savingsRate:"Savings Rate",
    compTitle:"📊 Month Comparison",prevMonth:"Previous month",vsLast:"vs last",
    incDiff:"Income diff",expDiff:"Expense diff",savDiff:"Savings diff",
    searchPh:"Search expenses...",filterCat:"All categories",filterAll:"All",
    amountFrom:"From",amountTo:"To",clearFilters:"Clear filters",
    ofTotal:"of total",
    // Goals
    goalsTab:"🎯 Goals",goalsTitle:"Financial Goals",addGoal:"+ New Goal",
    goalName:"Goal name",goalTarget:"Target amount",goalSaved:"Saved so far",
    goalDate:"Target date (optional)",goalNotes:"Notes",goalPriority:"Priority",goalStatus:"Status",
    priorities:["High 🔴","Medium 🟡","Low 🟢"],prioColors:["#E8534A","#E8A020","#4CC8A3"],
    goalStatuses:["Active","Completed ✅","Paused"],
    goalProgress:"Progress",goalRemaining:"Remaining",goalEstimate:"Est. completion",
    allocate:"Add savings",allocPh:"Amount",noGoals:"No goals yet. Set your first goal! 🎯",
    moToComplete:m=>`~${m} months`,
    // Notifications
    notifBell:"Notifications",notifEmpty:"All clear 👍",dismissAll:"Clear all",
    notifBudget80:(n,p)=>`⚠️ "${n}" is at ${p}% of budget`,
    notifBudgetOver:(n,v)=>`🚨 "${n}" exceeded by ${v} EGP`,
    notifBankLow:(n,v)=>`⚠️ "${n}" balance is low: ${v} EGP`,
    notifGoal25:n=>`🎯 "${n}" reached 25% ✨`,
    notifGoal50:n=>`🎯 "${n}" reached 50% 🔥`,
    notifGoal75:n=>`🎯 "${n}" reached 75% 💪`,
    notifGoalDone:n=>`🎉 Goal "${n}" completed!`,
    notifSavLow:(a,tg)=>`💡 Savings rate ${a}% is below your target ${tg}%`,
    savingsTarget:"Savings target %",minBankAlert:"Min. bank alert",notifSettings:"Alert settings",
    // Cash vs Bank
    payMethod:"Payment method",pmCash:"💵 Cash",pmDebit:"💳 Debit Card",pmCredit:"🏦 Credit Card",pmTransfer:"↗️ Bank Transfer",pmWallet:"📱 Digital Wallet",
    pmLabels:["💵 Cash","💳 Debit Card","🏦 Credit Card","↗️ Bank Transfer","📱 Digital Wallet"],
    selectBank:"Select bank",bankRequired:"Select a bank for this payment method",
    cashBalance:"💵 Cash Balance",setCashBal:"Update cash balance",cashBalPh:"Cash balance EGP",
    pmBreakdown:"Payment method breakdown",totalLiquid:"Total liquidity",
    // Analytics
    analyticsTitle:"📊 Yearly Analytics",
    avgMonthSpend:"Avg monthly spending",avgMonthInc:"Avg monthly income",
    highSpendMonth:"Highest spending month",highIncMonth:"Highest income month",
    topExpCat:"Top expense category",topIncSrc:"Top income source",
    totYearSav:"Total year savings",yearSavRate:"Year savings rate",
    monthlyTrend:"Monthly trend",netWorthGrowth:"Net Worth growth",
    incVsExp:"Income vs Expenses",catRanking:"Category ranking",
    noData:"Not enough data for analysis yet",
    // Backup & Restore
    backupTitle:"💾 Backup & Restore",
    exportJSON:"⬇ Export JSON",importJSON:"⬆ Import JSON",
    backupDesc:"Save all your data to a JSON file or restore from a previous backup",
    backupVersion:"Data version",backupDate:"Backup date",
    importConfirm:"This will replace ALL current data with the backup. Are you sure?",
    importSuccess:"✅ Data imported successfully!",importErr:"❌ Invalid or corrupted backup file",
    importValidating:"Validating...",
    backupInclude:"Data included",
    showBackup:"💾 Backup",
    // Onboarding
    obWelcomeTitle:"Welcome! 🎉",obWelcomeSub:"Let's help you take control of your finances from day one",obStart:"Let's go!",
    obSkip:"Skip all this",obNext:"Next →",obBack:"← Back",obDone:"Start using the app 🚀",
    obSteps:["Income","Banks","Budgets","First Goal","First Expense"],
    obStep1Title:"What's your monthly income?",obStep1Sub:"Add your main income source — you can add more later",obStep1Tip:"💡 Knowing your income is the first step in financial planning",
    obStep2Title:"Do you have bank accounts?",obStep2Sub:"Add the banks you use — you don't have to add all of them now",obStep2Tip:"💡 Add your actual balances to accurately track your liquidity",
    obStep3Title:"Set your monthly budgets",obStep3Sub:"How much do you want to spend per category? These are just suggestions",obStep3Tip:"💡 A realistic budget beats a perfect one every time",
    obStep4Title:"What's your financial dream?",obStep4Sub:"Set your first savings goal — a flat, car, trip, anything!",obStep4Tip:"💡 A specific goal motivates you to stick to your budget",
    obStep5Title:"Add your first expense",obStep5Sub:"Log a real expense you paid today or yesterday",obStep5Tip:"💡 Daily tracking makes a difference — small expenses add up",
    obSkipStep:"Skip this step",
    // Empty states
    esIncome:"No income sources yet",esIncomeAction:"Add your first income source →",
    esExpenses:"No expenses this month yet",esExpensesAction:"Log your first expense →",
    esBanks:"No bank accounts yet",esBanksAction:"Add your first account →",
    esGoals:"No financial goals yet",esGoalsAction:"Set your first goal →",
    esInstallments:"No installments or debts yet",
    esInvestments:"No investments yet",
  },
};

/* ── default categories ──────────────────────────────────── */
const DEFAULT_CATS=[
  {id:1,budget:8000},{id:2,budget:4000},{id:3,budget:1500},
  {id:4,budget:1200},{id:5,budget:1000},{id:6,budget:800},
].map((c,i)=>({...c,nameAr:TR.ar.catDefaults[i],nameEn:TR.en.catDefaults[i]}));

/* ── Animated budget input ───────────────────────────────── */
function BudgetInput({value,onChange,fontBody,dir}){
  const[focused,setFocused]=useState(false);
  const[flash,setFlash]=useState(false);
  const prev=useRef(value);
  useEffect(()=>{
    if(prev.current!==value){setFlash(true);const t=setTimeout(()=>setFlash(false),550);prev.current=value;return()=>clearTimeout(t);}
  },[value]);
  return(
    <input type="number" value={value} onChange={onChange}
      onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)}
      style={{width:72,border:`1.5px solid ${focused?C1:LINE}`,borderRadius:8,
        background:flash?"rgba(76,200,163,0.18)":focused?"#fff":"#F5FEFC",
        fontSize:13,color:INK,outline:"none",textAlign:"center",fontWeight:700,
        fontFamily:fontBody,padding:"4px 6px",
        transform:focused?"scale(1.04)":"scale(1)",
        boxShadow:focused?`0 0 0 3px rgba(44,152,160,0.18)`:flash?"0 0 0 2px rgba(76,200,163,0.25)":"none",
        transition:"border-color .22s,box-shadow .22s,transform .20s,background .30s"}}/>
  );
}

/* ── Empty state illustration ────────────────────────────── */
function EmptyState({emoji,title,action,onAction,t}){
  return(
    <div style={{textAlign:"center",padding:"32px 16px",display:"flex",flexDirection:"column",alignItems:"center",gap:12}}>
      <div style={{width:72,height:72,background:`linear-gradient(135deg,${C5},${C6})`,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:30,boxShadow:`0 4px 18px rgba(44,152,160,0.15)`}}>
        {emoji}
      </div>
      <div style={{color:"#8ABAB5",fontSize:14,fontWeight:600,lineHeight:1.4}}>{title}</div>
      {action&&onAction&&(
        <button onClick={onAction} style={{background:"none",border:`1.5px solid ${C1}`,color:C1,borderRadius:9,padding:"7px 16px",fontSize:13,fontWeight:700,cursor:"pointer",fontFamily:t.fontHead,marginTop:4}}>
          {action}
        </button>
      )}
    </div>
  );
}

/* ── Onboarding wizard ───────────────────────────────────── */
function OnboardingWizard({t,lang,categories,setCats:setCategoriesExt,incomes,setIncomes,banks,setBanks,goals,setGoals,expenses,setExpenses,onDone,budgetFor,setBudgetForMonth}){
  const fmt=n=>Number(n).toLocaleString(t.locale,{maximumFractionDigits:0});
  const[step,setStep]=useState(0);// 0=welcome, 1-5=steps, 6=done
  const[incF,setIncF]=useState({name:"",amount:"",typeIdx:0});
  const[bankF,setBankF]=useState({name:"",balance:""});
  const[goalF,setGoalF]=useState({name:"",target:"",date:"",priority:0});
  const[expF,setExpF]=useState({desc:"",amount:"",catId:1});
  const TOTAL=5;
  const egBanks=t.egyptBanks;
  const next=()=>setStep(s=>Math.min(s+1,6));
  const back=()=>setStep(s=>Math.max(s-1,1));
  const addInc=()=>{const a=parseFloat(incF.amount);if(!incF.name.trim()||isNaN(a)||a<=0)return;setIncomes([...incomes,{...incF,id:Date.now(),amount:a,recurring:true,startMonth:NOW_M,startYear:NOW_Y}]);setIncF({name:"",amount:"",typeIdx:0});};
  const addBank=()=>{const b=parseFloat(bankF.balance);if(!bankF.name.trim()||isNaN(b))return;setBanks([...banks,{id:Date.now(),name:bankF.name.trim(),balance:b}]);setBankF({name:"",balance:""});};
  const addGoal=()=>{const tg=parseFloat(goalF.target);if(!goalF.name.trim()||isNaN(tg)||tg<=0)return;setGoals([...goals,{...goalF,id:Date.now(),target:tg,saved:0,notes:"",status:0}]);setGoalF({name:"",target:"",date:"",priority:0});};
  const addExp=()=>{const a=parseFloat(expF.amount);if(!expF.desc.trim()||isNaN(a)||a<=0)return;setExpenses([{id:Date.now(),desc:expF.desc.trim(),amount:a,catId:Number(expF.catId),month:NOW_M,year:NOW_Y,pm:0},...expenses]);setExpF({desc:"",amount:"",catId:1});};

  const stepTitles=[t.obStep1Title,t.obStep2Title,t.obStep3Title,t.obStep4Title,t.obStep5Title];
  const stepSubs=[t.obStep1Sub,t.obStep2Sub,t.obStep3Sub,t.obStep4Sub,t.obStep5Sub];
  const stepTips=[t.obStep1Tip,t.obStep2Tip,t.obStep3Tip,t.obStep4Tip,t.obStep5Tip];

  const overlay={position:"fixed",inset:0,background:"rgba(28,53,50,0.82)",backdropFilter:"blur(8px)",zIndex:999,display:"flex",alignItems:"center",justifyContent:"center",padding:16};
  const card={background:CARD,borderRadius:20,padding:"28px 26px",maxWidth:500,width:"100%",boxShadow:"0 24px 64px rgba(0,0,0,0.25)",maxHeight:"90vh",overflowY:"auto"};
  const inpS={...inp({dir:t.dir,fontBody:t.fontBody},{width:"100%",marginBottom:9})};

  if(step===0) return(
    <div style={overlay}>
      <div style={{...card,textAlign:"center"}}>
        <div style={{width:80,height:80,background:GRAD,borderRadius:"50%",margin:"0 auto 18px",display:"flex",alignItems:"center",justifyContent:"center",fontSize:36,boxShadow:`0 8px 24px rgba(44,152,160,0.35)`}}>💰</div>
        <h2 style={{fontFamily:t.fontHead,fontSize:24,fontWeight:900,color:INK,marginBottom:8}}>{t.obWelcomeTitle}</h2>
        <p style={{color:"#6A9E98",fontSize:14,marginBottom:24,lineHeight:1.6}}>{t.obWelcomeSub}</p>
        <div style={{display:"flex",gap:8,justifyContent:"center",marginBottom:22}}>
          {Array.from({length:TOTAL}).map((_,i)=><div key={i} style={{width:28,height:4,borderRadius:2,background:LINE}}/>)}
        </div>
        <button onClick={()=>setStep(1)} style={{...btn({fontHead:t.fontHead},C1,{width:"100%",padding:"13px",fontSize:15}),marginBottom:10}}>{t.obStart}</button>
        <button onClick={onDone} style={{background:"none",border:"none",color:"#8ABAB5",cursor:"pointer",fontSize:13,fontFamily:t.fontBody}}>{t.obSkip}</button>
      </div>
    </div>
  );

  if(step===6) return(
    <div style={overlay}>
      <div style={{...card,textAlign:"center"}}>
        <div style={{fontSize:56,marginBottom:14}}>🎉</div>
        <h2 style={{fontFamily:t.fontHead,fontSize:22,fontWeight:900,color:INK,marginBottom:8}}>{lang==="ar"?"خلاص! جهّزنا التطبيق لك":"All set! Your app is ready"}</h2>
        <p style={{color:"#6A9E98",fontSize:13,marginBottom:20}}>{lang==="ar"?"دلوقتي تقدر تتابع فلوسك بسهولة":"Now you can track your money with ease"}</p>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:22,textAlign:t.dir==="rtl"?"right":"left"}}>
          {[{e:"💰",l:lang==="ar"?"مصادر الدخل":"Income sources",v:incomes.length},{e:"🏦",l:lang==="ar"?"حسابات بنكية":"Bank accounts",v:banks.length},{e:"🎯",l:lang==="ar"?"أهداف مالية":"Financial goals",v:goals.length},{e:"📝",l:lang==="ar"?"مصاريف مسجلة":"Expenses logged",v:expenses.length}].map((k,i)=>(
            <div key={i} style={{background:PAPER,borderRadius:10,padding:"10px 12px",display:"flex",alignItems:"center",gap:9}}>
              <span style={{fontSize:18}}>{k.e}</span>
              <div><div style={{fontSize:10,color:"#8ABAB5"}}>{k.l}</div><div style={{fontWeight:800,color:C1,fontFamily:t.fontHead,fontSize:15}}>{k.v}</div></div>
            </div>
          ))}
        </div>
        <button onClick={onDone} style={btn({fontHead:t.fontHead},C1,{width:"100%",padding:"13px",fontSize:15})}>{t.obDone}</button>
      </div>
    </div>
  );

  const curStep=step-1;
  return(
    <div style={overlay}>
      <div style={card}>
        {/* progress bar */}
        <div style={{display:"flex",gap:6,marginBottom:20}}>
          {Array.from({length:TOTAL}).map((_,i)=>(
            <div key={i} style={{flex:1,height:5,borderRadius:3,background:i<step?C1:i===curStep?C3:LINE,transition:"background .3s"}}/>
          ))}
        </div>
        {/* step label */}
        <div style={{fontSize:11,color:C1,fontWeight:700,marginBottom:4,fontFamily:t.fontHead}}>
          {t.obSteps[curStep]} · {step}/{TOTAL}
        </div>
        <h3 style={{fontFamily:t.fontHead,fontSize:19,fontWeight:900,color:INK,marginBottom:5}}>{stepTitles[curStep]}</h3>
        <p style={{color:"#6A9E98",fontSize:13,marginBottom:16,lineHeight:1.5}}>{stepSubs[curStep]}</p>
        {/* tip */}
        <div style={{background:`${C1}11`,border:`1px solid ${C1}33`,borderRadius:9,padding:"8px 12px",fontSize:12,color:C1,marginBottom:18,fontWeight:500}}>{stepTips[curStep]}</div>

        {/* ── STEP 1: Income ── */}
        {step===1&&<>
          <div style={{display:"flex",flexDirection:"column",gap:2,marginBottom:12}}>
            <input value={incF.name} onChange={e=>setIncF({...incF,name:e.target.value})} placeholder={t.incomeNamePh} style={inpS}/>
            <input value={incF.amount} onChange={e=>setIncF({...incF,amount:e.target.value})} placeholder={t.incomeAmountPh} inputMode="decimal" style={inpS}/>
            <select value={incF.typeIdx} onChange={e=>setIncF({...incF,typeIdx:parseInt(e.target.value)})} style={inpS}>
              {t.incomeTypes.map((x,i)=><option key={i} value={i}>{x}</option>)}
            </select>
            <button onClick={addInc} style={btn({fontHead:t.fontHead},C3,{width:"100%",padding:"10px",fontSize:13,marginBottom:4})}>+ {t.save}</button>
          </div>
          {incomes.length>0&&<div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:8}}>
            {incomes.slice(-3).map(inc=>(
              <div key={inc.id} style={{display:"flex",justifyContent:"space-between",background:PAPER,borderRadius:8,padding:"8px 12px",fontSize:13}}>
                <span style={{fontWeight:700}}>{inc.name}</span>
                <span style={{fontWeight:800,color:C1}}>{fmt(inc.amount)} {t.currency}</span>
              </div>
            ))}
          </div>}
        </>}

        {/* ── STEP 2: Banks ── */}
        {step===2&&<>
          <div style={{display:"flex",flexDirection:"column",gap:2,marginBottom:12}}>
            <select value={bankF.name} onChange={e=>setBankF({...bankF,name:e.target.value})} style={inpS}>
              <option value="">{t.bankNamePh}</option>
              {egBanks.map((b,i)=><option key={i} value={b}>{b}</option>)}
            </select>
            <input value={bankF.balance} onChange={e=>setBankF({...bankF,balance:e.target.value})} placeholder={t.bankBalancePh} inputMode="decimal" style={inpS}/>
            <button onClick={addBank} style={btn({fontHead:t.fontHead},C3,{width:"100%",padding:"10px",fontSize:13,marginBottom:4})}>+ {t.save}</button>
          </div>
          {banks.length>0&&<div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:8}}>
            {banks.map(b=>(
              <div key={b.id} style={{display:"flex",justifyContent:"space-between",background:PAPER,borderRadius:8,padding:"8px 12px",fontSize:13}}>
                <span style={{fontWeight:700}}>🏦 {b.name}</span>
                <span style={{fontWeight:800,color:C1}}>{fmt(b.balance)} {t.currency}</span>
              </div>
            ))}
          </div>}
        </>}

        {/* ── STEP 3: Budgets ── */}
        {step===3&&<div style={{display:"flex",flexDirection:"column",gap:8,marginBottom:12}}>
          {categories.map(c=>(
            <div key={c.id} style={{display:"flex",alignItems:"center",justifyContent:"space-between",background:PAPER,borderRadius:9,padding:"8px 12px"}}>
              <span style={{fontSize:13,fontWeight:700,flex:1}}>{lang==="ar"?c.nameAr:c.nameEn}</span>
              <div style={{display:"flex",alignItems:"center",gap:5}}>
                <BudgetInput value={budgetFor(c,NOW_M)} onChange={e=>setBudgetForMonth(c.id,e.target.value)} fontBody={t.fontBody} dir={t.dir}/>
                <span style={{fontSize:11,color:"#8ABAB5"}}>{t.currency}</span>
              </div>
            </div>
          ))}
        </div>}

        {/* ── STEP 4: Goal ── */}
        {step===4&&<>
          <div style={{display:"flex",flexDirection:"column",gap:2,marginBottom:12}}>
            <input value={goalF.name} onChange={e=>setGoalF({...goalF,name:e.target.value})} placeholder={t.goalName} style={inpS}/>
            <input value={goalF.target} onChange={e=>setGoalF({...goalF,target:e.target.value})} placeholder={t.goalTarget+" ("+t.currency+")"} inputMode="decimal" style={inpS}/>
            <input type="date" value={goalF.date} onChange={e=>setGoalF({...goalF,date:e.target.value})} style={inpS}/>
            <button onClick={addGoal} style={btn({fontHead:t.fontHead},C3,{width:"100%",padding:"10px",fontSize:13,marginBottom:4})}>+ {t.save}</button>
          </div>
          {goals.length>0&&<div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:8}}>
            {goals.map(g=>(
              <div key={g.id} style={{display:"flex",justifyContent:"space-between",background:PAPER,borderRadius:8,padding:"8px 12px",fontSize:13}}>
                <span style={{fontWeight:700}}>🎯 {g.name}</span>
                <span style={{fontWeight:800,color:C1}}>{fmt(g.target)} {t.currency}</span>
              </div>
            ))}
          </div>}
        </>}

        {/* ── STEP 5: Expense ── */}
        {step===5&&<>
          <div style={{display:"flex",flexDirection:"column",gap:2,marginBottom:12}}>
            <input value={expF.desc} onChange={e=>setExpF({...expF,desc:e.target.value})} placeholder={t.descPh} style={inpS}/>
            <input value={expF.amount} onChange={e=>setExpF({...expF,amount:e.target.value})} placeholder={t.amountPh} inputMode="decimal" style={inpS}/>
            <select value={expF.catId} onChange={e=>setExpF({...expF,catId:e.target.value})} style={inpS}>
              {categories.map(c=><option key={c.id} value={c.id}>{lang==="ar"?c.nameAr:c.nameEn}</option>)}
            </select>
            <button onClick={addExp} style={btn({fontHead:t.fontHead},C3,{width:"100%",padding:"10px",fontSize:13,marginBottom:4})}>+ {t.add}</button>
          </div>
          {expenses.length>0&&<div style={{background:PAPER,borderRadius:8,padding:"8px 12px",fontSize:13,marginBottom:8}}>
            ✅ {lang==="ar"?`تم تسجيل ${expenses.length} مصروف`:`${expenses.length} expense(s) logged`}
          </div>}
        </>}

        {/* nav buttons */}
        <div style={{display:"flex",gap:9,marginTop:8}}>
          {step>1&&<button onClick={back} style={{...btn({fontHead:t.fontHead},"#E8F8F5",{color:C1,flex:1,padding:"10px",fontSize:13}),border:`1px solid ${LINE}`}}>{t.obBack}</button>}
          <button onClick={()=>step===TOTAL?setStep(6):next()} style={btn({fontHead:t.fontHead},C1,{flex:2,padding:"10px",fontSize:13})}>
            {step===TOTAL?t.obDone:t.obNext}
          </button>
        </div>
        <button onClick={()=>{if(step===TOTAL)setStep(6);else next();}} style={{background:"none",border:"none",color:"#8ABAB5",cursor:"pointer",fontSize:11,fontFamily:t.fontBody,width:"100%",marginTop:8,textAlign:"center"}}>{t.obSkipStep}</button>
      </div>
    </div>
  );
}

/* ── Main component ──────────────────────────────────────── */
export default function BudgetTracker(){
  const[lang,setLang]=useState("ar");
  const t=TR[lang];
  const fmt=n=>Number(n).toLocaleString(t.locale,{maximumFractionDigits:0});
  const fmtPct=n=>(Number(n)||0).toFixed(1)+"%";

  /* ── load persisted state ── */
  const saved=useMemo(()=>lsLoad(),[]);

  const[activeTab,setActiveTab]=useState(1);
  const[selectedMonth,setSelectedMonth]=useState(NOW_M);
  const[categories,setCategories]=useState(()=>saved?.categories||DEFAULT_CATS);
  const catName=c=>lang==="ar"?c.nameAr:c.nameEn;

  const[expenses,setExpenses]=useState(()=>saved?.expenses||[]);
  const[desc,setDesc]=useState("");
  const[amount,setAmount]=useState("");
  const[catId,setCatId]=useState(1);
  const[payMethod,setPayMethod]=useState(0); // 0=cash,1=debit,2=credit,3=transfer,4=wallet
  const[payBankId,setPayBankId]=useState("");
  const[cashBalance,setCashBalance]=useState(()=>saved?.cashBalance??0);
  const[showCashForm,setShowCashForm]=useState(false);
  const[cashInput,setCashInput]=useState("");
  const[editingExpId,setEditingExpId]=useState(null);
  const[editDesc,setEditDesc]=useState("");
  const[editAmount,setEditAmount]=useState("");
  const[newCatName,setNewCatName]=useState("");
  const[newCatBudget,setNewCatBudget]=useState("");
  const[showCatForm,setShowCatForm]=useState(false);
  const[formError,setFormError]=useState("");

  // search & filter
  const[searchQ,setSearchQ]=useState("");
  const[filterCatId,setFilterCatId]=useState("all");
  const[filterAmtMin,setFilterAmtMin]=useState("");
  const[filterAmtMax,setFilterAmtMax]=useState("");

  const[incomes,setIncomes]=useState(()=>saved?.incomes||[]);
  const[showIncForm,setShowIncForm]=useState(false);
  const[incForm,setIncForm]=useState({name:"",typeIdx:0,amount:"",recurring:true,startMonth:NOW_M,startYear:NOW_Y});

  const[installments,setInstallments]=useState(()=>saved?.installments||[]);
  const[showInstForm,setShowInstForm]=useState(false);
  const[instForm,setInstForm]=useState({name:"",typeIdx:0,monthlyAmount:"",totalMonths:"",paidMonths:"0",startMonth:NOW_M,startYear:NOW_Y});

  const[investments,setInvestments]=useState(()=>saved?.investments||[]);
  const[showInvForm,setShowInvForm]=useState(false);
  const[invForm,setInvForm]=useState({name:"",typeIdx:0,principal:"",returnRate:"",durationMonths:"",startMonth:NOW_M,startYear:NOW_Y});

  const[banks,setBanks]=useState(()=>saved?.banks||[]);
  const[showBankForm,setShowBankForm]=useState(false);
  const[bankForm,setBankForm]=useState({name:"",balance:""});
  const[editingBankId,setEditingBankId]=useState(null);
  const[editBankName,setEditBankName]=useState("");
  const[editBankBalance,setEditBankBalance]=useState("");
  const[removingBankId,setRemovingBankId]=useState(null);

  // recurring expenses
  const[recurring,setRecurring]=useState(()=>saved?.recurring||[]);
  const[showRecForm,setShowRecForm]=useState(false);
  const[recForm,setRecForm]=useState({name:"",amount:"",freqIdx:2,startDate:"",endDate:"",active:true,catId:1});

  // ── goals ──
  const[goals,setGoals]=useState(()=>saved?.goals||[]);
  const[showGoalForm,setShowGoalForm]=useState(false);
  const[editingGoalId,setEditingGoalId]=useState(null);
  const[goalForm,setGoalForm]=useState({name:"",target:"",saved:"",date:"",priority:0,notes:"",status:0});
  const[allocGoalId,setAllocGoalId]=useState(null);
  const[allocAmt,setAllocAmt]=useState("");

  // ── notifications ──
  const[dismissedNotifs,setDismissedNotifs]=useState(()=>saved?.dismissedNotifs||[]);
  const[showNotifPanel,setShowNotifPanel]=useState(false);
  const[notifPrefs,setNotifPrefs]=useState(()=>saved?.notifPrefs||{savTarget:20,minBank:5000});
  const[showNotifSettings,setShowNotifSettings]=useState(false);

  // ── backup & restore ──
  const[showBackup,setShowBackup]=useState(false);
  const[backupMsg,setBackupMsg]=useState("");
  const importRef=useRef(null);

  // ── onboarding ──
  const[onboardingDone,setOnboardingDone]=useState(()=>{
    const s=lsLoad();
    return s?s.onboardingDone===true:false;
  });

  /* ── auto-save to localStorage on every state change ── */
  useEffect(()=>{
    lsSave({categories,expenses,incomes,installments,investments,banks,recurring,goals,dismissedNotifs,notifPrefs,cashBalance,onboardingDone});
  },[categories,expenses,incomes,installments,investments,banks,recurring,goals,dismissedNotifs,notifPrefs]);

  /* ── computed ── */
  const monthExpenses=useMemo(()=>expenses.filter(e=>e.month===selectedMonth&&e.year===NOW_Y),[expenses,selectedMonth]);

  // inject recurring expenses into months automatically
  const allExpensesWithRecurring=useMemo(()=>{
    const extra=[];
    recurring.forEach(r=>{
      if(!r.active)return;
      const start=new Date(r.startDate||`${NOW_Y}-01-01`);
      const end=r.endDate?new Date(r.endDate):null;
      for(let m=0;m<12;m++){
        const mDate=new Date(NOW_Y,m,1);
        if(mDate<new Date(start.getFullYear(),start.getMonth(),1))continue;
        if(end&&mDate>new Date(end.getFullYear(),end.getMonth(),1))continue;
        // check not already created
        const key=`rec_${r.id}_${NOW_Y}_${m}`;
        if(!expenses.find(e=>e.recurKey===key)){
          extra.push({id:key,recurKey:key,desc:r.name,amount:Number(r.amount),catId:Number(r.catId),month:m,year:NOW_Y,isRecurring:true});
        }
      }
    });
    return [...expenses,...extra];
  },[expenses,recurring]);

  const monthExpAll=useMemo(()=>allExpensesWithRecurring.filter(e=>e.month===selectedMonth&&e.year===NOW_Y),[allExpensesWithRecurring,selectedMonth]);

  const spentByCat=useMemo(()=>{
    const map={};
    for(const c of categories)map[c.id]=0;
    for(const e of monthExpAll)map[e.catId]=(map[e.catId]||0)+e.amount;
    return map;
  },[monthExpAll,categories]);

  const budgetFor=(c,m=selectedMonth)=>(c.monthBudgets&&c.monthBudgets[m]!==undefined)?c.monthBudgets[m]:c.budget;
  const setBudgetForMonth=(id,val)=>{
    const b=parseFloat(val);
    setCategories(categories.map(x=>x.id===id?{...x,monthBudgets:{...(x.monthBudgets||{}),[selectedMonth]:isNaN(b)?0:b}}:x));
  };

  const totalBudget=categories.reduce((s,c)=>s+budgetFor(c),0);
  const totalSpent=monthExpAll.reduce((s,e)=>s+e.amount,0);
  const overCats=categories.filter(c=>(spentByCat[c.id]||0)>budgetFor(c));
  const totalOver=totalSpent>totalBudget;

  const pieData=categories.map((c,i)=>({name:catName(c),value:spentByCat[c.id]||0,color:PALETTE[i%PALETTE.length]})).filter(d=>d.value>0);

  const instActiveIn=(inst,mAbs)=>{const start=inst.startYear*12+inst.startMonth;const idx=mAbs-start;return idx>=0&&idx<inst.totalMonths;};
  const incomeInMonth=monthIdx=>incomes.reduce((s,inc)=>{
    const start=inc.startYear*12+inc.startMonth;
    const m=NOW_Y*12+monthIdx;
    if(inc.recurring)return m>=start?s+inc.amount:s;
    return m===start?s+inc.amount:s;
  },0);

  const instThisMonth=installments.filter(inst=>instActiveIn(inst,NOW_Y*12+selectedMonth));
  const totalInstThisMonth=instThisMonth.reduce((s,i)=>s+i.monthlyAmount,0);
  const totalIncomeThisMonth=incomeInMonth(selectedMonth);
  const netThisMonth=totalIncomeThisMonth-totalSpent-totalInstThisMonth;
  const savingsAmount=totalIncomeThisMonth-totalSpent;
  const savingsRate=totalIncomeThisMonth>0?(savingsAmount/totalIncomeThisMonth)*100:0;

  // prev month comparison
  const prevM=selectedMonth===0?11:selectedMonth-1;
  const prevY=selectedMonth===0?NOW_Y-1:NOW_Y;
  const prevMonthExpenses=allExpensesWithRecurring.filter(e=>e.month===prevM&&e.year===prevY);
  const prevIncome=incomeInMonth(prevM);
  const prevSpent=prevMonthExpenses.reduce((s,e)=>s+e.amount,0);
  const prevSavings=prevIncome-prevSpent;
  const incDiff=totalIncomeThisMonth-prevIncome;
  const expDiff=totalSpent-prevSpent;
  const savDiff=savingsAmount-prevSavings;

  const totalInvestments=investments.reduce((s,i)=>s+i.principal,0);
  const totalExpectedReturn=investments.reduce((s,i)=>s+(i.principal*i.returnRate/100*i.durationMonths/12),0);
  const recurringMonthlyIncome=incomes.filter(i=>i.recurring).reduce((s,i)=>s+i.amount,0);
  const totalBankBalance=banks.reduce((s,b)=>s+b.balance,0);
  const totalDebtRemaining=installments.reduce((s,i)=>s+i.monthlyAmount*(i.totalMonths-i.paidMonths),0);
  const netWorth=totalBankBalance+totalInvestments-totalDebtRemaining;

  const monthlySummary=t.months.map((m,i)=>{
    const spent=allExpensesWithRecurring.filter(e=>e.month===i&&e.year===NOW_Y).reduce((s,e)=>s+e.amount,0);
    const inst=installments.reduce((s,x)=>instActiveIn(x,NOW_Y*12+i)?s+x.monthlyAmount:s,0);
    return{name:m.slice(0,3),[t.incomeKey]:incomeInMonth(i),[t.expensesKey]:spent,[t.instKey]:inst};
  });

  // filtered expenses list
  const filteredExpenses=useMemo(()=>{
    return monthExpAll.filter(e=>{
      if(searchQ&&!e.desc.toLowerCase().includes(searchQ.toLowerCase()))return false;
      if(filterCatId!=="all"&&String(e.catId)!==String(filterCatId))return false;
      if(filterAmtMin&&e.amount<parseFloat(filterAmtMin))return false;
      if(filterAmtMax&&e.amount>parseFloat(filterAmtMax))return false;
      return true;
    });
  },[monthExpAll,searchQ,filterCatId,filterAmtMin,filterAmtMax]);

  /* ── smart notifications ── */
  const activeNotifications=useMemo(()=>{
    const all=[];
    // budget warnings
    categories.forEach(c=>{
      const sp=spentByCat[c.id]||0,bgt=budgetFor(c),pct=bgt>0?sp/bgt*100:0,nm=catName(c);
      if(pct>=100)all.push({id:`b100_${c.id}_${selectedMonth}`,type:"critical",msg:t.notifBudgetOver(nm,fmt(sp-bgt))});
      else if(pct>=80)all.push({id:`b80_${c.id}_${selectedMonth}`,type:"warning",msg:t.notifBudget80(nm,Math.round(pct))});
    });
    // bank low balance
    banks.forEach(b=>{
      if(notifPrefs.minBank>0&&b.balance<notifPrefs.minBank)
        all.push({id:`bank_${b.id}`,type:"warning",msg:t.notifBankLow(b.name,fmt(b.balance))});
    });
    // goal milestones
    goals.filter(g=>g.status===0).forEach(g=>{
      const pct=g.target>0?g.saved/g.target*100:0;
      if(pct>=100)all.push({id:`g100_${g.id}`,type:"success",msg:t.notifGoalDone(g.name)});
      else if(pct>=75)all.push({id:`g75_${g.id}`,type:"info",msg:t.notifGoal75(g.name)});
      else if(pct>=50)all.push({id:`g50_${g.id}`,type:"info",msg:t.notifGoal50(g.name)});
      else if(pct>=25)all.push({id:`g25_${g.id}`,type:"info",msg:t.notifGoal25(g.name)});
    });
    // savings below target
    if(notifPrefs.savTarget>0&&totalIncomeThisMonth>0&&savingsRate<notifPrefs.savTarget)
      all.push({id:`sav_${selectedMonth}_${NOW_Y}`,type:"warning",msg:t.notifSavLow(Math.round(savingsRate),notifPrefs.savTarget)});
    return all.filter(n=>!dismissedNotifs.includes(n.id));
  },[categories,spentByCat,banks,goals,notifPrefs,dismissedNotifs,savingsRate,totalIncomeThisMonth,selectedMonth,t,lang]);

  const notifColors={critical:CORAL,warning:AMBER,success:C3,info:C1};
  const notifIcons={critical:"🚨",warning:"⚠️",success:"✅",info:"ℹ️"};

  /* ── goals actions ── */
  const saveGoal=()=>{
    const tgt=parseFloat(goalForm.target),sv=parseFloat(goalForm.saved)||0;
    if(!goalForm.name.trim()||isNaN(tgt)||tgt<=0)return;
    if(editingGoalId){
      setGoals(goals.map(g=>g.id===editingGoalId?{...g,...goalForm,target:tgt,saved:sv}:g));
      setEditingGoalId(null);
    }else{
      setGoals([...goals,{...goalForm,id:Date.now(),target:tgt,saved:sv}]);
    }
    setGoalForm({name:"",target:"",saved:"",date:"",priority:0,notes:"",status:0});
    setShowGoalForm(false);
  };
  const allocateToGoal=id=>{
    const a=parseFloat(allocAmt);if(isNaN(a)||a<=0)return;
    setGoals(goals.map(g=>g.id===id?{...g,saved:Math.min(g.saved+a,g.target),status:g.saved+a>=g.target?1:g.status}:g));
    setAllocGoalId(null);setAllocAmt("");
  };

  /* ── actions ── */
  const addExpense=()=>{
    setFormError("");
    const amt=parseFloat(amount);
    if(!desc.trim())return setFormError(t.descErr);
    if(isNaN(amt)||amt<=0)return setFormError(t.amtErr);
    const isBankPm=payMethod>0;
    if(isBankPm&&!payBankId)return setFormError(t.bankRequired);
    setExpenses([{id:Date.now(),desc:desc.trim(),amount:amt,catId:Number(catId),month:selectedMonth,year:NOW_Y,pm:payMethod,bankId:isBankPm?payBankId:null},...expenses]);
    // auto-deduct
    if(payMethod===0){setCashBalance(cb=>Math.max(0,cb-amt));}
    else if(isBankPm&&payBankId){setBanks(bs=>bs.map(b=>b.id===payBankId?{...b,balance:Math.max(0,b.balance-amt)}:b));}
    setDesc("");setAmount("");
  };
  const saveExpenseEdit=id=>{
    const amt=parseFloat(editAmount);
    if(!editDesc.trim()||isNaN(amt)||amt<=0)return;
    setExpenses(expenses.map(e=>e.id===id?{...e,desc:editDesc.trim(),amount:amt}:e));
    setEditingExpId(null);
  };
  const addBank=()=>{
    const bal=parseFloat(bankForm.balance);
    if(!bankForm.name.trim()||isNaN(bal))return;
    setBanks([...banks,{id:Date.now(),name:bankForm.name.trim(),balance:bal}]);
    setBankForm({name:"",balance:""});setShowBankForm(false);
  };
  const saveBankEdit=id=>{
    const bal=parseFloat(editBankBalance);
    if(!editBankName.trim()||isNaN(bal))return;
    setBanks(banks.map(b=>b.id===id?{...b,name:editBankName.trim(),balance:bal}:b));
    setEditingBankId(null);
  };
  const removeBank=id=>{
    setRemovingBankId(id);
    setTimeout(()=>{setBanks(bs=>bs.filter(b=>b.id!==id));setRemovingBankId(null);},320);
  };
  const addRecurring=()=>{
    const amt=parseFloat(recForm.amount);
    if(!recForm.name.trim()||isNaN(amt)||amt<=0)return;
    setRecurring([...recurring,{...recForm,id:Date.now(),amount:amt}]);
    setRecForm({name:"",amount:"",freqIdx:2,startDate:"",endDate:"",active:true,catId:1});
    setShowRecForm(false);
  };

  // payment method breakdown for this month
  const pmBreakdown=useMemo(()=>{
    const map={};
    monthExpAll.forEach(e=>{const k=t.pmLabels[e.pm??0]||t.pmLabels[0];map[k]=(map[k]||0)+e.amount;});
    return Object.entries(map).map(([name,value],i)=>({name,value,color:PALETTE[i%PALETTE.length]}));
  },[monthExpAll,t,lang]);

  const totalLiquid=cashBalance+totalBankBalance;

  /* ── yearly analytics ── */
  const yearlyStats=useMemo(()=>{
    const months=t.months.map((name,i)=>{
      const sp=allExpensesWithRecurring.filter(e=>e.month===i&&e.year===NOW_Y).reduce((s,e)=>s+e.amount,0);
      const inst=installments.reduce((s,x)=>instActiveIn(x,NOW_Y*12+i)?s+x.monthlyAmount:s,0);
      const inc=incomeInMonth(i);
      const net=inc-sp-inst;
      return{name:name.slice(0,3),fullName:name,idx:i,spent:sp,inst,inc,net,total:sp+inst};
    });
    const filled=months.filter((_,i)=>i<=NOW_M);
    const nM=filled.length||1;
    const totSpend=filled.reduce((s,m)=>s+m.total,0);
    const totInc=filled.reduce((s,m)=>s+m.inc,0);
    const totSav=totInc-totSpend;
    const maxSpM=months.reduce((a,b)=>b.total>a.total?b:a,months[0]);
    const maxIncM=months.reduce((a,b)=>b.inc>a.inc?b:a,months[0]);
    const catTotals=categories.map(c=>({
      name:catName(c),
      total:allExpensesWithRecurring.filter(e=>e.catId===c.id&&e.year===NOW_Y).reduce((s,e)=>s+e.amount,0),
    })).sort((a,b)=>b.total-a.total);
    const topInc=incomes.length?[...incomes].sort((a,b)=>b.amount-a.amount)[0]:null;
    // net worth growth (cumulative savings per month)
    let cumNW=totalBankBalance+cashBalance+totalInvestments-totalDebtRemaining;
    const nwGrowth=months.map((m,i)=>{
      if(i>NOW_M)return{name:m.name,nw:null};
      const approx=i===NOW_M?cumNW:cumNW-(months.slice(i+1,NOW_M+1).reduce((s,x)=>s+x.net,0));
      return{name:m.name,nw:Math.round(approx)};
    });
    return{months,filled,avgSpend:totSpend/nM,avgInc:totInc/nM,totSav,savRate:totInc>0?totSav/totInc*100:0,maxSpM,maxIncM,catTotals,topInc,nwGrowth};
  },[allExpensesWithRecurring,installments,incomes,categories,t.months,lang,totalBankBalance,cashBalance,totalInvestments,totalDebtRemaining]);

  /* ── backup & restore ── */
  const DATA_VERSION=6;
  const exportJSON=()=>{
    const data={
      _version:DATA_VERSION,
      _date:new Date().toISOString(),
      _app:"BudgetTracker",
      categories,expenses,incomes,installments,investments,banks,recurring,goals,
      cashBalance,notifPrefs,dismissedNotifs,
    };
    const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
    const a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download=`budget-backup-${new Date().toISOString().slice(0,10)}.json`;
    a.click();URL.revokeObjectURL(a.href);
    setBackupMsg(t.importSuccess.replace("استيراد","تصدير").replace("Import","Export"));
    setTimeout(()=>setBackupMsg(""),3000);
  };
  const importJSON=file=>{
    if(!file)return;
    const reader=new FileReader();
    reader.onload=e=>{
      try{
        const data=JSON.parse(e.target.result);
        if(!data._version||data._app!=="BudgetTracker")throw new Error("invalid");
        const msg=`${t.importConfirm}\n\n${t.backupVersion}: ${data._version}\n${t.backupDate}: ${data._date?new Date(data._date).toLocaleDateString(t.locale):"—"}`;
        if(!window.confirm(msg))return;
        if(data.categories)setCategories(data.categories);
        if(data.expenses)setExpenses(data.expenses);
        if(data.incomes)setIncomes(data.incomes);
        if(data.installments)setInstallments(data.installments);
        if(data.investments)setInvestments(data.investments);
        if(data.banks)setBanks(data.banks);
        if(data.recurring)setRecurring(data.recurring);
        if(data.goals)setGoals(data.goals);
        if(typeof data.cashBalance==="number")setCashBalance(data.cashBalance);
        if(data.notifPrefs)setNotifPrefs(data.notifPrefs);
        setBackupMsg(t.importSuccess);
        setTimeout(()=>setBackupMsg(""),4000);
      }catch{
        setBackupMsg(t.importErr);
        setTimeout(()=>setBackupMsg(""),4000);
      }
    };
    reader.readAsText(file);
    if(importRef.current)importRef.current.value="";
  };
  const exportCSV=()=>{
    const rows=[];
    const mn=t.months[selectedMonth];
    rows.push([`${t.appTitle} - ${mn} ${NOW_Y}`],[],
      [t.monthIncome,totalIncomeThisMonth],[t.monthSpending,totalSpent],[t.monthInst,totalInstThisMonth],[t.netBalance,netThisMonth],
      [],[`=== ${t.incomeTitle} ===`],[t.namePh,"Type",t.currency]);
    incomes.forEach(inc=>rows.push([inc.name,t.incomeTypes[inc.typeIdx],inc.amount]));
    rows.push([],[`=== ${t.expensesOf(mn)} ===`],[t.descPh,"Category",t.currency]);
    monthExpAll.forEach(e=>{const cat=categories.find(c=>c.id===e.catId);rows.push([e.desc,cat?catName(cat):"-",e.amount]);});
    rows.push([],[`=== Banks ===`],["Bank","Balance"]);
    banks.forEach(b=>rows.push([b.name,b.balance]));
    rows.push([],[`Net Worth: ${netWorth}`]);
    const csv="\uFEFF"+rows.map(r=>r.map(cell=>`"${String(cell??"").replace(/"/g,'""')}"`).join(",")).join("\r\n");
    const a=document.createElement("a");
    a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv;charset=utf-8;"}));
    a.download=`budget-${mn}-${NOW_Y}.csv`;a.click();URL.revokeObjectURL(a.href);
  };
  const exportPDF=()=>{
    const mn=t.months[selectedMonth];
    const topExp=[...monthExpAll].sort((a,b)=>b.amount-a.amount).slice(0,5);
    const html=`<!DOCTYPE html><html dir="${t.dir}"><head><meta charset="UTF-8"/>
<style>
  *{margin:0;padding:0;box-sizing:border-box}
  body{font-family:${lang==="ar"?"'Segoe UI','Arial'":"'Segoe UI','Helvetica'"};color:#1C3532;background:#fff;padding:0}
  @page{size:A4;margin:18mm 15mm}
  .page{page-break-after:always}
  .header{background:linear-gradient(135deg,#2C98A0,#4CC8A3);color:#fff;padding:24px 28px;border-radius:0 0 12px 12px}
  .header h1{font-size:22px;font-weight:900;margin-bottom:4px}
  .header p{font-size:11px;opacity:.8}
  .kpi-row{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:18px 0}
  .kpi{background:#F0FAF8;border-radius:10px;padding:12px;text-align:center;border-top:3px solid #2C98A0}
  .kpi .val{font-size:18px;font-weight:900;color:#2C98A0}
  .kpi .lbl{font-size:10px;color:#6A9E98;margin-top:3px}
  .section{margin:18px 0}
  .section h2{font-size:14px;font-weight:800;color:#2C98A0;border-bottom:2px solid #C6E8E3;padding-bottom:6px;margin-bottom:10px}
  table{width:100%;border-collapse:collapse;font-size:11px}
  th{background:#F0FAF8;color:#2C98A0;font-weight:700;padding:7px 10px;text-align:${t.dir==="rtl"?"right":"left"};border:1px solid #C6E8E3}
  td{padding:6px 10px;border:1px solid #E8F4F2;vertical-align:top}
  tr:nth-child(even) td{background:#FAFFFE}
  .badge{display:inline-block;padding:2px 8px;border-radius:4px;font-size:10px;font-weight:700}
  .badge-teal{background:#DCF0EE;color:#2C98A0}
  .badge-red{background:#FDECEA;color:#E8534A}
  .badge-amber{background:#FFF4E0;color:#E8A020}
  .goal-bar{height:8px;background:#DCF0EC;border-radius:4px;overflow:hidden;margin-top:4px}
  .goal-fill{height:100%;background:linear-gradient(90deg,#2C98A0,#4CC8A3);border-radius:4px}
  .net-worth{background:linear-gradient(135deg,#2C98A0,#4CC8A3);color:#fff;border-radius:10px;padding:14px 18px;display:flex;justify-content:space-between;align-items:center;margin-top:10px}
  .net-worth .label{font-size:12px;opacity:.85}
  .net-worth .value{font-size:22px;font-weight:900}
  .footer{text-align:center;color:#8ABAB5;font-size:9px;margin-top:20px;border-top:1px solid #C6E8E3;padding-top:10px}
  .two-col{display:grid;grid-template-columns:1fr 1fr;gap:14px}
  .pm-item{display:flex;justify-content:space-between;align-items:center;padding:5px 0;border-bottom:1px solid #E8F4F2;font-size:11px}
</style></head><body>
<div class="header">
  <h1>💰 ${t.appTitle}</h1>
  <p>${mn} ${NOW_Y} · ${lang==="ar"?"تاريخ التقرير":"Generated"}: ${new Date().toLocaleDateString(t.locale,{day:"numeric",month:"long",year:"numeric"})}</p>
</div>
<div style="padding:0 10px">
<div class="kpi-row">
  <div class="kpi"><div class="val">${fmt(totalIncomeThisMonth)}</div><div class="lbl">${t.monthIncome} (${t.currency})</div></div>
  <div class="kpi"><div class="val" style="color:#E8534A">${fmt(totalSpent)}</div><div class="lbl">${t.monthSpending} (${t.currency})</div></div>
  <div class="kpi"><div class="val" style="color:${savingsAmount>=0?"#2C98A0":"#E8534A"}">${fmt(savingsAmount)}</div><div class="lbl">${t.savingsAmount} (${t.currency})</div></div>
  <div class="kpi"><div class="val" style="color:${netWorth>=0?"#2C98A0":"#E8534A"}">${fmt(netWorth)}</div><div class="lbl">${t.netWorth} (${t.currency})</div></div>
</div>
<div class="two-col">
  <div class="section">
    <h2>🏦 ${t.bankTitle}</h2>
    <table><tr><th>${t.bankNamePh}</th><th>${t.currency}</th></tr>
      ${banks.map(b=>`<tr><td>${b.name}</td><td><b>${fmt(b.balance)}</b></td></tr>`).join("")}
      <tr><td><b>${t.totalBankBalance}</b></td><td><b style="color:#2C98A0">${fmt(totalBankBalance)}</b></td></tr>
      <tr><td>💵 ${t.cashBalance}</td><td><b style="color:#E8A020">${fmt(cashBalance)}</b></td></tr>
    </table>
  </div>
  <div class="section">
    <h2>📊 ${t.pmBreakdown}</h2>
    ${pmBreakdown.length===0?`<p style="color:#8ABAB5;font-size:11px">${t.noExpensesIn(mn)}</p>`:pmBreakdown.map(p=>`<div class="pm-item"><span>${p.name}</span><b>${fmt(p.value)} ${t.currency}</b></div>`).join("")}
  </div>
</div>
<div class="section">
  <h2>📥 ${t.incomeTitle}</h2>
  <table><tr><th>${t.namePh}</th><th>${lang==="ar"?"النوع":"Type"}</th><th>${t.recurring}</th><th>${t.currency}</th></tr>
    ${incomes.map(inc=>`<tr><td>${inc.name}</td><td>${t.incomeTypes[inc.typeIdx]}</td><td>${inc.recurring?t.recurring:t.oneTime}</td><td><b>${fmt(inc.amount)}</b></td></tr>`).join("")}
  </table>
</div>
<div class="section">
  <h2>📤 ${t.expensesOf(mn)}</h2>
  <table><tr><th>${t.descPh}</th><th>${lang==="ar"?"الفئة":"Category"}</th><th>${t.payMethod}</th><th>${t.currency}</th></tr>
    ${monthExpAll.map(e=>{const c=categories.find(x=>x.id===e.catId);return`<tr><td>${e.desc}</td><td>${c?catName(c):"-"}</td><td>${t.pmLabels[e.pm??0]||t.pmLabels[0]}</td><td>${fmt(e.amount)}</td></tr>`;}).join("")}
  </table>
</div>
<div class="two-col">
  <div class="section">
    <h2>🔝 ${lang==="ar"?"أعلى المصاريف":"Top Expenses"}</h2>
    <table><tr><th>#</th><th>${t.descPh}</th><th>${t.currency}</th></tr>
      ${topExp.map((e,i)=>`<tr><td>${i+1}</td><td>${e.desc}</td><td><b>${fmt(e.amount)}</b></td></tr>`).join("")}
    </table>
  </div>
  <div class="section">
    <h2>📊 ${lang==="ar"?"الميزانية بالفئات":"Category Budgets"}</h2>
    <table><tr><th>${lang==="ar"?"الفئة":"Category"}</th><th>${lang==="ar"?"المصروف":"Spent"}</th><th>${lang==="ar"?"الميزانية":"Budget"}</th></tr>
      ${categories.map(c=>{const sp=spentByCat[c.id]||0,bgt=budgetFor(c),over=sp>bgt;return`<tr><td>${catName(c)}</td><td style="color:${over?"#E8534A":"inherit"}">${fmt(sp)}</td><td>${fmt(bgt)}</td></tr>`;}).join("")}
    </table>
  </div>
</div>
${goals.length>0?`<div class="section">
  <h2>🎯 ${t.goalsTitle}</h2>
  <table><tr><th>${t.goalName}</th><th>${lang==="ar"?"المستهدف":"Target"}</th><th>${lang==="ar"?"المدخر":"Saved"}</th><th>${t.goalProgress}</th><th>${lang==="ar"?"الحالة":"Status"}</th></tr>
    ${goals.map(g=>{const pct=g.target>0?Math.min(g.saved/g.target*100,100):0;return`<tr><td><b>${g.name}</b><div class="goal-bar"><div class="goal-fill" style="width:${pct}%"></div></div></td><td>${fmt(g.target)}</td><td>${fmt(g.saved)}</td><td><b style="color:${pct>=100?"#4CC8A3":"#2C98A0"}">${pct.toFixed(1)}%</b></td><td><span class="badge badge-teal">${t.goalStatuses[g.status]}</span></td></tr>`;}).join("")}
  </table>
</div>`:""}
<div class="section">
  <h2>📅 ${t.compTitle}</h2>
  <table><tr><th></th><th>${t.months[selectedMonth]}</th><th>${t.months[prevM]}</th><th>${lang==="ar"?"التغيير":"Change"}</th></tr>
    <tr><td>${t.monthIncome}</td><td>${fmt(totalIncomeThisMonth)}</td><td>${fmt(prevIncome)}</td><td style="color:${incDiff>=0?"#2C98A0":"#E8534A"}">${incDiff>=0?"+":""}${fmt(incDiff)}</td></tr>
    <tr><td>${t.monthSpending}</td><td>${fmt(totalSpent)}</td><td>${fmt(prevSpent)}</td><td style="color:${expDiff<=0?"#2C98A0":"#E8534A"}">${expDiff>=0?"+":""}${fmt(expDiff)}</td></tr>
    <tr><td>${t.savingsAmount}</td><td>${fmt(savingsAmount)}</td><td>${fmt(prevSavings)}</td><td style="color:${savDiff>=0?"#2C98A0":"#E8534A"}">${savDiff>=0?"+":""}${fmt(savDiff)}</td></tr>
  </table>
</div>
<div class="net-worth">
  <div><div class="label">${t.netWorth}</div></div>
  <div class="value">${netWorth>=0?"+":""}${fmt(netWorth)} ${t.currency}</div>
</div>
<div class="footer">${t.appTitle} · ${mn} ${NOW_Y} · Page 1</div>
</div></body></html>`;
    const w=window.open("","_blank");
    if(w){w.document.write(html);w.document.close();setTimeout(()=>{w.print();},600);}
  };

  /* ── styles ── */
  const S={
    card:{background:CARD,border:`1px solid ${LINE}`,borderRadius:14,padding:20,boxShadow:"0 1px 4px rgba(44,152,160,0.07)"},
    h:{fontFamily:t.fontHead,fontSize:16,fontWeight:700},
  };

  const diffBadge=(val)=>{
    const pos=val>=0;
    return(
      <span style={{fontSize:13,fontWeight:700,color:pos?C1:CORAL,background:pos?"rgba(44,152,160,0.10)":"rgba(232,83,74,0.10)",borderRadius:6,padding:"2px 8px"}}>
        {pos?"+":""}{fmt(val)} {t.currency}
      </span>
    );
  };

  /* ── render ── */
  return(
    <div dir={t.dir} style={{minHeight:"100vh",background:PAPER,color:INK,fontFamily:t.fontBody}}>
      <link rel="stylesheet" href={"https://fonts.googleapis.com/css2?family=Cairo:wght@600;700;800;900&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Sora:wght@600;700;800&family=Inter:wght@400;500;600&display=swap"}/>
      {/* ── onboarding wizard ── */}
      {!onboardingDone&&(
        <OnboardingWizard
          t={t} lang={lang}
          categories={categories} setCats={setCategories}
          incomes={incomes} setIncomes={setIncomes}
          banks={banks} setBanks={setBanks}
          goals={goals} setGoals={setGoals}
          expenses={expenses} setExpenses={setExpenses}
          budgetFor={budgetFor} setBudgetForMonth={setBudgetForMonth}
          onDone={()=>setOnboardingDone(true)}
        />
      )}
      <style>{`
        button:hover{opacity:.88;transform:translateY(-1px);}
        button:active{opacity:.75;transform:translateY(0);}
        input[type=text]:hover,input[type=number]:hover,select:hover{border-color:${C3}!important;background:#F5FEFC!important;}
        input[type=text]:focus,select:focus{border-color:${C1}!important;box-shadow:0 0 0 3px rgba(44,152,160,0.16)!important;outline:none!important;}
        @keyframes barGrow{from{width:0%}}
        @keyframes slideIn{from{opacity:0;transform:translateY(-10px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
        @keyframes slideOut{from{opacity:1;transform:scale(1);max-height:120px}to{opacity:0;transform:scale(.95);max-height:0}}
        @keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
        .bank-in{animation:slideIn .28s cubic-bezier(.4,0,.2,1) forwards}
        .bank-out{animation:slideOut .30s cubic-bezier(.4,0,.2,1) forwards;overflow:hidden}
        .progress-bar{animation:barGrow .6s cubic-bezier(.4,0,.2,1)}
        .month-card{transition:transform .18s,box-shadow .18s}
        .month-card:hover{transform:translateY(-2px);box-shadow:0 6px 20px rgba(44,152,160,0.14)!important}
        .fade-in{animation:fadeIn .3s ease forwards}
        @keyframes notifDrop{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
        .notif-panel{animation:notifDrop .22s ease forwards}
        @keyframes goalPop{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:scale(1)}}
        .goal-card{animation:goalPop .25s ease forwards;transition:box-shadow .18s,transform .18s}
        .goal-card:hover{transform:translateY(-2px)!important;box-shadow:0 8px 24px rgba(44,152,160,0.13)!important}
        @media print{.no-print,button{display:none!important}body{background:#fff!important}*{box-shadow:none!important}}
      `}</style>

      {/* ═══ HEADER ═══ */}
      <div style={{background:GRAD,padding:"22px 20px 0",color:"#fff"}}>
        <div style={{maxWidth:1040,margin:"0 auto"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12,marginBottom:18}}>
            <div>
              <div style={{fontSize:12,opacity:.75,fontWeight:600}}>{NOW_Y}</div>
              <h1 style={{fontFamily:t.fontHead,fontSize:28,fontWeight:900,margin:0,textShadow:"0 2px 12px rgba(0,0,0,0.15)"}}>{t.appTitle}</h1>
            </div>
            <div style={{display:"flex",gap:8,alignItems:"center",flexWrap:"wrap"}}>
              {[
                {l:t.monthIncome,v:fmt(totalIncomeThisMonth),c:"#7CF2C8"},
                {l:t.monthSpending,v:fmt(totalSpent),c:"#fff"},
                {l:t.monthInst,v:fmt(totalInstThisMonth),c:"#FFD166"},
                {l:t.netBalance,v:(netThisMonth>=0?"+":"")+fmt(netThisMonth),c:netThisMonth>=0?"#7CF2C8":"#FF9AA2"},
              ].map((k,i)=>(
                <div key={i} style={{background:"rgba(255,255,255,0.14)",backdropFilter:"blur(6px)",borderRadius:12,padding:"7px 12px",textAlign:"center",border:"1px solid rgba(255,255,255,0.2)"}}>
                  <div style={{fontSize:10,opacity:.85}}>{k.l}</div>
                  <div style={{fontSize:15,fontWeight:800,fontFamily:t.fontHead,color:k.c}}>{k.v} <span style={{fontSize:9}}>{t.currency}</span></div>
                </div>
              ))}
              {/* ── notification bell ── */}
              <div style={{position:"relative"}} className="no-print">
                <button onClick={()=>{setShowNotifPanel(!showNotifPanel);setShowNotifSettings(false);}} style={{background:"rgba(255,255,255,0.18)",color:"#fff",border:"1.5px solid rgba(255,255,255,0.4)",borderRadius:10,padding:"8px 12px",fontSize:16,cursor:"pointer",position:"relative",lineHeight:1}}>
                  🔔
                  {activeNotifications.length>0&&(
                    <span style={{position:"absolute",top:-5,right:-5,background:CORAL,color:"#fff",borderRadius:"50%",width:18,height:18,fontSize:10,display:"flex",alignItems:"center",justifyContent:"center",fontWeight:900,border:"2px solid rgba(44,152,160,0.8)"}}>{Math.min(activeNotifications.length,9)}</span>
                  )}
                </button>
                {showNotifPanel&&(
                  <div className="notif-panel" style={{position:"absolute",top:48,right:0,width:320,background:CARD,borderRadius:14,boxShadow:"0 16px 48px rgba(0,0,0,0.18)",border:`1px solid ${LINE}`,zIndex:100,overflow:"hidden"}}>
                    <div style={{padding:"12px 14px",borderBottom:`1px solid ${LINE}`,display:"flex",justifyContent:"space-between",alignItems:"center",background:PAPER}}>
                      <span style={{fontFamily:t.fontHead,fontWeight:700,fontSize:13,color:INK}}>{t.notifBell} {activeNotifications.length>0&&<span style={{background:CORAL,color:"#fff",borderRadius:10,padding:"1px 7px",fontSize:10,fontWeight:800}}>{activeNotifications.length}</span>}</span>
                      <div style={{display:"flex",gap:6}}>
                        <button onClick={()=>setShowNotifSettings(!showNotifSettings)} style={{background:"none",border:`1px solid ${LINE}`,color:C1,borderRadius:6,padding:"2px 8px",cursor:"pointer",fontSize:10,fontWeight:700,fontFamily:t.fontHead}}>⚙</button>
                        {activeNotifications.length>0&&<button onClick={()=>setDismissedNotifs([...dismissedNotifs,...activeNotifications.map(n=>n.id)])} style={{background:"none",border:"none",color:"#8ABAB5",cursor:"pointer",fontSize:11,fontFamily:t.fontBody}}>{t.dismissAll}</button>}
                      </div>
                    </div>
                    {showNotifSettings&&(
                      <div style={{padding:"10px 14px",borderBottom:`1px solid ${LINE}`,background:"#FAFFFE",display:"flex",gap:10,flexWrap:"wrap"}}>
                        <div style={{flex:1,minWidth:120}}>
                          <div style={{fontSize:10,color:"#8ABAB5",marginBottom:3}}>{t.savingsTarget}</div>
                          <input type="number" value={notifPrefs.savTarget} onChange={e=>setNotifPrefs({...notifPrefs,savTarget:Number(e.target.value)})} style={inp(t,{padding:"4px 8px",fontSize:12,width:"100%"})}/>
                        </div>
                        <div style={{flex:1,minWidth:120}}>
                          <div style={{fontSize:10,color:"#8ABAB5",marginBottom:3}}>{t.minBankAlert} ({t.currency})</div>
                          <input type="number" value={notifPrefs.minBank} onChange={e=>setNotifPrefs({...notifPrefs,minBank:Number(e.target.value)})} style={inp(t,{padding:"4px 8px",fontSize:12,width:"100%"})}/>
                        </div>
                      </div>
                    )}
                    <div style={{maxHeight:320,overflowY:"auto"}}>
                      {activeNotifications.length===0?(
                        <div style={{padding:"24px",textAlign:"center",color:"#8ABAB5",fontSize:13}}>{t.notifEmpty}</div>
                      ):activeNotifications.map(n=>(
                        <div key={n.id} style={{padding:"10px 14px",borderBottom:`1px solid ${LINE}`,display:"flex",gap:9,alignItems:"flex-start",background:notifColors[n.type]+"0D"}}>
                          <span style={{fontSize:15,flexShrink:0,marginTop:1}}>{notifIcons[n.type]}</span>
                          <span style={{fontSize:12,color:INK,flex:1,lineHeight:1.5,fontWeight:500}}>{n.msg}</span>
                          <button onClick={()=>setDismissedNotifs([...dismissedNotifs,n.id])} style={{background:"none",border:"none",color:"#C0D8D5",cursor:"pointer",fontSize:16,flexShrink:0,lineHeight:1}}>×</button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <button onClick={()=>setLang(lang==="ar"?"en":"ar")} className="no-print" style={{background:"#fff",color:C1,border:"none",borderRadius:10,padding:"9px 16px",fontSize:13,fontWeight:800,cursor:"pointer",fontFamily:t.fontHead}}>{t.langBtn}</button>
              <button onClick={exportCSV} className="no-print" style={{background:"rgba(255,255,255,0.18)",color:"#fff",border:"1.5px solid rgba(255,255,255,0.4)",borderRadius:10,padding:"8px 12px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:t.fontHead}}>{t.exportExcel}</button>
              <button onClick={exportPDF} className="no-print" style={{background:"rgba(255,255,255,0.18)",color:"#fff",border:"1.5px solid rgba(255,255,255,0.4)",borderRadius:10,padding:"8px 12px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:t.fontHead}}>{t.exportPDF}</button>
              <button onClick={()=>setShowBackup(!showBackup)} className="no-print" style={{background:"rgba(255,255,255,0.18)",color:"#fff",border:"1.5px solid rgba(255,255,255,0.4)",borderRadius:10,padding:"8px 12px",fontSize:12,fontWeight:700,cursor:"pointer",fontFamily:t.fontHead}}>{t.showBackup}</button>
              <input ref={importRef} type="file" accept=".json" style={{display:"none"}} onChange={e=>importJSON(e.target.files[0])}/>
            </div>
          </div>
          {/* ── backup panel ── */}
          {showBackup&&(
            <div className="fade-in" style={{background:"rgba(255,255,255,0.12)",backdropFilter:"blur(8px)",borderRadius:12,padding:"14px 16px",marginBottom:10,border:"1px solid rgba(255,255,255,0.2)"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8,flexWrap:"wrap",gap:8}}>
                <div>
                  <div style={{fontFamily:t.fontHead,fontWeight:800,fontSize:14,color:"#fff"}}>{t.backupTitle}</div>
                  <div style={{fontSize:11,opacity:.75,marginTop:2}}>{t.backupDesc}</div>
                </div>
                <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
                  <button onClick={exportJSON} style={{background:"rgba(255,255,255,0.9)",color:C1,border:"none",borderRadius:9,padding:"8px 14px",fontSize:12,fontWeight:800,cursor:"pointer",fontFamily:t.fontHead}}>{t.exportJSON}</button>
                  <button onClick={()=>importRef.current?.click()} style={{background:"rgba(255,255,255,0.2)",color:"#fff",border:"1.5px solid rgba(255,255,255,0.5)",borderRadius:9,padding:"8px 14px",fontSize:12,fontWeight:800,cursor:"pointer",fontFamily:t.fontHead}}>{t.importJSON}</button>
                </div>
              </div>
              {backupMsg&&(
                <div style={{fontSize:12,fontWeight:700,color:backupMsg.includes("❌")?"#FF9AA2":"#7CF2C8",marginTop:6,background:"rgba(0,0,0,0.15)",borderRadius:7,padding:"6px 12px"}}>{backupMsg}</div>
              )}
              <div style={{fontSize:10,opacity:.6,marginTop:6,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:4}}>
                <span>{t.backupInclude}: {lang==="ar"?"المصاريف، الدخل، البنوك، الأقساط، الاستثمارات، الأهداف":"Expenses, Income, Banks, Installments, Investments, Goals"} · v{6}</span>
                <button onClick={()=>{setOnboardingDone(false);setShowBackup(false);}} style={{background:"none",border:"none",color:"rgba(255,255,255,0.55)",cursor:"pointer",fontSize:10,fontFamily:t.fontBody,textDecoration:"underline"}}>
                  {lang==="ar"?"إعادة الإعداد الأولي":"Restart onboarding"}
                </button>
              </div>
            </div>
          )}
          <div style={{display:"flex",gap:4,overflowX:"auto"}}>
            {t.months.map((m,i)=>(
              <button key={i} onClick={()=>setSelectedMonth(i)} style={{flexShrink:0,padding:"7px 12px",borderRadius:"10px 10px 0 0",border:"none",cursor:"pointer",fontFamily:t.fontHead,fontSize:12,fontWeight:700,background:selectedMonth===i?PAPER:"rgba(255,255,255,0.08)",color:selectedMonth===i?C1:"rgba(255,255,255,0.8)"}}>
                {m}{i===NOW_M&&<span style={{margin:"0 3px",fontSize:7,color:selectedMonth===i?C3:"#7CF2C8"}}>●</span>}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ TABS ═══ */}
      <div style={{background:CARD,borderBottom:`1px solid ${LINE}`,position:"sticky",top:0,zIndex:5}}>
        <div style={{maxWidth:1040,margin:"0 auto",display:"flex",overflowX:"auto"}}>
          {t.tabs.map((tab,i)=>(
            <button key={i} onClick={()=>setActiveTab(i)} style={{padding:"12px 18px",border:"none",cursor:"pointer",fontFamily:t.fontHead,whiteSpace:"nowrap",fontSize:13,fontWeight:700,background:"transparent",color:activeTab===i?C1:"#7AA09A",borderBottom:activeTab===i?`3px solid ${C1}`:"3px solid transparent"}}>
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div style={{maxWidth:1040,margin:"0 auto",padding:"18px 14px",display:"flex",flexDirection:"column",gap:18}}>

        {/* negative net warning */}
        {netThisMonth<0&&(totalIncomeThisMonth>0||totalSpent+totalInstThisMonth>0)&&(
          <div style={{background:"#FFF0F1",border:`2px solid ${CORAL}`,borderRadius:12,padding:"11px 16px",fontSize:14,color:CORAL,fontWeight:700}}>
            {t.negativeNet(fmt(Math.abs(netThisMonth)))}
          </div>
        )}

        {/* ════ TAB 0: INCOME ════ */}
        {activeTab===0&&<>
          {/* KPI row */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:12}}>
            {[{l:t.totalMonthIncome,v:fmt(totalIncomeThisMonth)+" "+t.currency,c:C1},{l:t.recurringIncome,v:fmt(recurringMonthlyIncome)+" "+t.currency,c:C3},{l:t.incomeSources,v:fmt(incomes.length),c:AMBER}]
              .map((k,i)=>(
                <div key={i} style={{...S.card,textAlign:"center",padding:14,borderTop:`4px solid ${k.c}`}}>
                  <div style={{fontSize:11,color:"#6A9E98",marginBottom:5}}>{k.l}</div>
                  <div style={{fontSize:18,fontWeight:800,color:k.c,fontFamily:t.fontHead}}>{k.v}</div>
                </div>
              ))}
          </div>
          {/* income list */}
          <div style={S.card}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <div style={S.h}>{t.incomeTitle}</div>
              <button onClick={()=>setShowIncForm(!showIncForm)} style={btn(t,showIncForm?"#6A9E98":C1,{fontSize:12})}>{showIncForm?t.cancel:t.addBtn}</button>
            </div>
            {showIncForm&&(
              <div className="fade-in" style={{background:PAPER,borderRadius:10,padding:14,marginBottom:14,display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:10}}>
                <input value={incForm.name} onChange={e=>setIncForm({...incForm,name:e.target.value})} placeholder={t.incomeNamePh} style={inp(t,{})}/>
                <select value={incForm.typeIdx} onChange={e=>setIncForm({...incForm,typeIdx:parseInt(e.target.value)})} style={inp(t,{})}>
                  {t.incomeTypes.map((x,i)=><option key={i} value={i}>{x}</option>)}
                </select>
                <input value={incForm.amount} onChange={e=>setIncForm({...incForm,amount:e.target.value})} placeholder={t.incomeAmountPh} inputMode="decimal" style={inp(t,{})}/>
                <select value={incForm.recurring?"1":"0"} onChange={e=>setIncForm({...incForm,recurring:e.target.value==="1"})} style={inp(t,{})}>
                  <option value="1">{t.recurring}</option><option value="0">{t.oneTime}</option>
                </select>
                <select value={incForm.startMonth} onChange={e=>setIncForm({...incForm,startMonth:parseInt(e.target.value)})} style={inp(t,{})}>
                  {t.months.map((m,i)=><option key={i} value={i}>{m}</option>)}
                </select>
                <button onClick={()=>{const a=parseFloat(incForm.amount);if(!incForm.name.trim()||isNaN(a)||a<=0)return;setIncomes([...incomes,{...incForm,id:Date.now(),amount:a}]);setIncForm({name:"",typeIdx:0,amount:"",recurring:true,startMonth:NOW_M,startYear:NOW_Y});setShowIncForm(false);}} style={btn(t,C3)}>{t.save}</button>
              </div>
            )}
            {incomes.length===0&&!showIncForm?(
              <EmptyState emoji="💰" title={t.esIncome} action={t.esIncomeAction} onAction={()=>setShowIncForm(true)} t={t}/>
            ):(
              <div style={{display:"flex",flexDirection:"column",gap:9}}>
                {incomes.map(inc=>(
                  <div key={inc.id} className="fade-in" style={{display:"flex",alignItems:"center",gap:10,border:`1px solid ${LINE}`,borderRadius:11,padding:"11px 13px",flexWrap:"wrap"}}>
                    <div style={{flex:1,minWidth:120}}>
                      <span style={{fontWeight:800,fontSize:14,fontFamily:t.fontHead}}>{inc.name}</span>
                      <span style={{margin:"0 7px",fontSize:11,background:"#D6F5EE",color:C2,borderRadius:5,padding:"2px 9px",fontWeight:700}}>{t.incomeTypes[inc.typeIdx]}</span>
                      <span style={{fontSize:11,background:inc.recurring?"#DCF0EE":"#FFF4E0",color:inc.recurring?C1:AMBER,borderRadius:5,padding:"2px 9px",fontWeight:700}}>{inc.recurring?t.recurring:t.oneTime}</span>
                    </div>
                    <div style={{fontSize:16,fontWeight:800,fontFamily:t.fontHead,color:C1}}>+{fmt(inc.amount)} {t.currency}</div>
                    <button onClick={()=>setIncomes(incomes.filter(i=>i.id!==inc.id))} style={{background:"none",border:"none",color:"#C0D8D5",cursor:"pointer",fontSize:17}}>×</button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>}

        {/* ════ TAB 1: EXPENSES ════ */}
        {activeTab===1&&<>
          {(totalOver||overCats.length>0)&&(
            <div style={{background:"#FFF0F1",border:`2px solid ${CORAL}`,borderRadius:12,padding:"11px 15px",fontSize:13,color:CORAL,fontWeight:700}}>
              ⚠️ {totalOver&&t.overBudgetBy(fmt(totalSpent-totalBudget))} {overCats.map(c=>t.catOver(catName(c)))}
            </div>
          )}

          {/* ── Savings Rate card ── */}
          <div style={{...S.card,borderTop:`4px solid ${C3}`}}>
            <div style={{...S.h,marginBottom:12}}>{t.savingsTitle}</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:12,marginBottom:14}}>
              {[{l:t.totalMonthIncome,v:fmt(totalIncomeThisMonth),c:C1},{l:t.monthSpending,v:fmt(totalSpent),c:CORAL},{l:t.savingsAmount,v:fmt(savingsAmount),c:C3}]
                .map((k,i)=>(
                  <div key={i} style={{background:PAPER,borderRadius:10,padding:12,textAlign:"center"}}>
                    <div style={{fontSize:11,color:"#6A9E98"}}>{k.l}</div>
                    <div style={{fontSize:17,fontWeight:800,color:k.c,fontFamily:t.fontHead}}>{k.v} <span style={{fontSize:10}}>{t.currency}</span></div>
                  </div>
                ))}
            </div>
            <div style={{display:"flex",justifyContent:"space-between",fontSize:13,marginBottom:6}}>
              <span style={{fontWeight:700}}>{t.savingsRate}</span>
              <span style={{fontWeight:800,color:savingsRate>=20?C1:savingsRate>=10?AMBER:CORAL}}>{fmtPct(savingsRate)}</span>
            </div>
            <div style={{height:10,background:"#DCF0EC",borderRadius:6,overflow:"hidden"}}>
              <div className="progress-bar" style={{height:"100%",width:`${Math.min(Math.max(savingsRate,0),100)}%`,background:savingsRate>=20?`linear-gradient(90deg,${C1},${C3})`:savingsRate>=10?AMBER:CORAL,borderRadius:6,transition:"width .4s"}}/>
            </div>
          </div>

          {/* ── Month Comparison card ── */}
          <div style={{...S.card}}>
            <div style={{...S.h,marginBottom:12}}>{t.compTitle} — {t.months[prevM]}</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:10}}>
              {[{l:t.incDiff,v:incDiff},{l:t.expDiff,v:expDiff,invert:true},{l:t.savDiff,v:savDiff}].map((k,i)=>(
                <div key={i} style={{background:PAPER,borderRadius:10,padding:11,textAlign:"center"}}>
                  <div style={{fontSize:11,color:"#6A9E98",marginBottom:5}}>{k.l}</div>
                  {diffBadge(k.invert?-k.v:k.v)}
                  <div style={{fontSize:11,color:"#8ABAB5",marginTop:4}}>{fmt(Math.abs(k.v))} {t.currency}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Add expense ── */}
          <div style={S.card}>
            <div style={{...S.h,marginBottom:11}}>{t.addExpense} — {t.months[selectedMonth]}</div>
            <div style={{display:"flex",gap:9,flexWrap:"wrap",marginBottom:8}}>
              <input value={desc} onChange={e=>setDesc(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addExpense()} placeholder={t.descPh} style={inp(t,{flex:"2 1 180px"})}/>
              <input value={amount} onChange={e=>setAmount(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addExpense()} placeholder={t.amountPh} inputMode="decimal" style={inp(t,{flex:"1 1 110px"})}/>
              <select value={catId} onChange={e=>setCatId(e.target.value)} style={inp(t,{flex:"1 1 140px"})}>
                {categories.map(c=><option key={c.id} value={c.id}>{catName(c)}</option>)}
              </select>
            </div>
            <div style={{display:"flex",gap:9,flexWrap:"wrap"}}>
              <select value={payMethod} onChange={e=>{setPayMethod(parseInt(e.target.value));setPayBankId("");}} style={inp(t,{flex:"1 1 170px"})}>
                {t.pmLabels.map((p,i)=><option key={i} value={i}>{p}</option>)}
              </select>
              {payMethod>0&&(
                <select value={payBankId} onChange={e=>setPayBankId(e.target.value)} style={inp(t,{flex:"1 1 150px"})}>
                  <option value="">{t.selectBank}</option>
                  {banks.map(b=><option key={b.id} value={b.id}>{b.name} — {fmt(b.balance)} {t.currency}</option>)}
                </select>
              )}
              <button onClick={addExpense} style={btn(t,C1)}>{t.add}</button>
            </div>
            {formError&&<div style={{marginTop:7,fontSize:12,color:CORAL,fontWeight:600}}>{formError}</div>}
          </div>

          {/* ── Cash & Bank cards ── */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:14}}>
            {/* cash balance */}
            <div style={{...S.card,borderTop:`4px solid ${AMBER}`,padding:16}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
                <div style={{fontFamily:t.fontHead,fontWeight:800,fontSize:14}}>{t.cashBalance}</div>
                <button onClick={()=>setShowCashForm(!showCashForm)} style={{background:"none",border:`1.5px solid ${LINE}`,color:C1,borderRadius:7,padding:"3px 9px",cursor:"pointer",fontSize:11,fontWeight:700,fontFamily:t.fontHead}}>{showCashForm?t.cancel:t.edit}</button>
              </div>
              <div style={{fontSize:24,fontWeight:900,fontFamily:t.fontHead,color:AMBER,marginBottom:4}}>{fmt(cashBalance)} <span style={{fontSize:13,fontWeight:600,color:"#8ABAB5"}}>{t.currency}</span></div>
              {showCashForm&&(
                <div className="fade-in" style={{display:"flex",gap:7,marginTop:8}}>
                  <input value={cashInput} onChange={e=>setCashInput(e.target.value)} placeholder={t.cashBalPh} inputMode="decimal" style={inp(t,{flex:1,fontSize:12,padding:"5px 9px"})}/>
                  <button onClick={()=>{const v=parseFloat(cashInput);if(!isNaN(v)&&v>=0){setCashBalance(v);setShowCashForm(false);setCashInput("");}}} style={btn(t,C3,{fontSize:11,padding:"5px 10px"})}>{t.save}</button>
                </div>
              )}
            </div>
            {/* bank balance */}
            <div style={{...S.card,borderTop:`4px solid ${C1}`,padding:16}}>
              <div style={{fontFamily:t.fontHead,fontWeight:800,fontSize:14,marginBottom:8}}>{t.totalBankBalance}</div>
              <div style={{fontSize:24,fontWeight:900,fontFamily:t.fontHead,color:C1,marginBottom:4}}>{fmt(totalBankBalance)} <span style={{fontSize:13,fontWeight:600,color:"#8ABAB5"}}>{t.currency}</span></div>
              <div style={{fontSize:11,color:"#6A9E98"}}>{t.totalLiquid}: <strong style={{color:C1}}>{fmt(totalLiquid)} {t.currency}</strong></div>
            </div>
          </div>

          {/* ── Charts ── */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:18}}>
            <div style={S.card}>
              <div style={{...S.h,marginBottom:7}}>{t.breakdown}</div>
              {pieData.length===0?(
                <div style={{padding:"36px 0",textAlign:"center",color:"#9B94AD",fontSize:13}}>{t.noExpensesIn(t.months[selectedMonth])}</div>
              ):(
                <div style={{height:230}}><ResponsiveContainer width="100%" height="100%">
                  <PieChart><Pie data={pieData} dataKey="value" nameKey="name" innerRadius={44} outerRadius={80} paddingAngle={3}>
                    {pieData.map((d,i)=><Cell key={i} fill={d.color}/>)}
                  </Pie><Tooltip formatter={v=>`${fmt(v)} ${t.currency}`}/><Legend iconType="circle" iconSize={8}/></PieChart>
                </ResponsiveContainer></div>
              )}
            </div>
            <div style={S.card}>
              <div style={{...S.h,marginBottom:7}}>{t.pmBreakdown}</div>
              {pmBreakdown.length===0?(
                <div style={{padding:"36px 0",textAlign:"center",color:"#9B94AD",fontSize:13}}>{t.noExpensesIn(t.months[selectedMonth])}</div>
              ):(
                <div style={{height:230}}><ResponsiveContainer width="100%" height="100%">
                  <PieChart><Pie data={pmBreakdown} dataKey="value" nameKey="name" innerRadius={44} outerRadius={80} paddingAngle={3}>
                    {pmBreakdown.map((d,i)=><Cell key={i} fill={d.color}/>)}
                  </Pie><Tooltip formatter={v=>`${fmt(v)} ${t.currency}`}/><Legend iconType="circle" iconSize={8}/></PieChart>
                </ResponsiveContainer></div>
              )}
            </div>
          </div>

          {/* ── Category Budgets ── */}
          <div style={S.card}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:11,gap:7}}>
                <div style={{...S.h,fontSize:13}}>{t.catBudgets(t.months[selectedMonth])}</div>
                <button onClick={()=>setShowCatForm(!showCatForm)} style={{background:"none",border:`2px solid ${C1}`,color:C1,borderRadius:8,padding:"4px 10px",fontSize:11,fontWeight:700,cursor:"pointer",fontFamily:t.fontHead}}>
                  {showCatForm?t.cancel:t.addCat}
                </button>
              </div>
              {showCatForm&&(
                <div style={{display:"flex",gap:7,marginBottom:11}}>
                  <input value={newCatName} onChange={e=>setNewCatName(e.target.value)} placeholder={t.namePh} style={inp(t,{flex:2})}/>
                  <input value={newCatBudget} onChange={e=>setNewCatBudget(e.target.value)} placeholder={t.budgetPh} style={inp(t,{flex:1})}/>
                  <button onClick={()=>{const b=parseFloat(newCatBudget);if(!newCatName.trim()||isNaN(b))return;const id=Math.max(...categories.map(c=>c.id))+1;setCategories([...categories,{id,budget:b,nameAr:newCatName.trim(),nameEn:newCatName.trim()}]);setNewCatName("");setNewCatBudget("");setShowCatForm(false);}} style={btn(t,C3,{fontSize:11,padding:"6px 11px"})}>{t.save}</button>
                </div>
              )}
              <div style={{display:"flex",flexDirection:"column",gap:11}}>
                {categories.map((c,i)=>{
                  const spent=spentByCat[c.id]||0,bgt=budgetFor(c);
                  const pct=bgt>0?Math.min((spent/bgt)*100,100):spent>0?100:0;
                  const over=spent>bgt,near=!over&&bgt>0&&spent/bgt>=0.85;
                  return(
                    <div key={c.id}>
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",fontSize:12,marginBottom:3}}>
                        <span style={{fontWeight:700}}>{catName(c)}{over&&<span style={{color:CORAL}}> ✕</span>}{near&&<span style={{color:AMBER}}> !</span>}</span>
                        <span style={{color:over?CORAL:"#4A7A75",fontWeight:600,display:"flex",alignItems:"center",gap:4}}>
                          {fmt(spent)} / <BudgetInput value={bgt} onChange={e=>setBudgetForMonth(c.id,e.target.value)} fontBody={t.fontBody} dir={t.dir}/> {t.currency}
                        </span>
                      </div>
                      <div style={{height:7,background:"#DCF0EC",borderRadius:5,overflow:"hidden"}}>
                        <div className="progress-bar" style={{height:"100%",width:`${pct}%`,background:over?CORAL:near?AMBER:PALETTE[i%PALETTE.length],borderRadius:5,transition:"width .35s"}}/>
                      </div>
                    </div>
                  );
                })}
              </div>
          </div>

          {/* ── Search & Filter ── */}
          <div style={S.card}>
            <div style={{...S.h,marginBottom:11}}>{t.expensesOf(t.months[selectedMonth])} <span style={{fontSize:12,color:"#8ABAB5",fontWeight:500}}>({filteredExpenses.length})</span></div>
            <div style={{display:"flex",gap:9,flexWrap:"wrap",marginBottom:13}}>
              <input value={searchQ} onChange={e=>setSearchQ(e.target.value)} placeholder={t.searchPh} style={inp(t,{flex:"2 1 160px",fontSize:13})}/>
              <select value={filterCatId} onChange={e=>setFilterCatId(e.target.value)} style={inp(t,{flex:"1 1 130px",fontSize:13})}>
                <option value="all">{t.filterCat}</option>
                {categories.map(c=><option key={c.id} value={c.id}>{catName(c)}</option>)}
              </select>
              <input value={filterAmtMin} onChange={e=>setFilterAmtMin(e.target.value)} placeholder={t.amountFrom} inputMode="decimal" style={inp(t,{width:85,fontSize:13})}/>
              <input value={filterAmtMax} onChange={e=>setFilterAmtMax(e.target.value)} placeholder={t.amountTo} inputMode="decimal" style={inp(t,{width:85,fontSize:13})}/>
              {(searchQ||filterCatId!=="all"||filterAmtMin||filterAmtMax)&&(
                <button onClick={()=>{setSearchQ("");setFilterCatId("all");setFilterAmtMin("");setFilterAmtMax("");}} style={{...btn(t,"#6A9E98",{fontSize:12,padding:"7px 12px"})}}>{t.clearFilters}</button>
              )}
            </div>
            {filteredExpenses.length===0?(
              <div style={{color:"#8ABAB5",fontSize:13}}>{t.noExpensesIn(t.months[selectedMonth])}.</div>
            ):(
              filteredExpenses.map(e=>{
                const cat=categories.find(c=>c.id===e.catId);
                const idx=categories.findIndex(c=>c.id===e.catId);
                const isEditing=editingExpId===e.id;
                return(
                  <div key={e.id} className="fade-in" style={{display:"flex",alignItems:"center",gap:9,padding:"8px 0",borderBottom:`1px solid ${LINE}`,flexWrap:"wrap"}}>
                    <span style={{width:8,height:8,borderRadius:"50%",background:PALETTE[idx%PALETTE.length],flexShrink:0}}/>
                    {e.isRecurring&&<span style={{fontSize:10,background:"#DCF0EE",color:C1,borderRadius:4,padding:"1px 6px",fontWeight:700}}>🔁</span>}
                    {isEditing?(
                      <>
                        <input value={editDesc} onChange={ev=>setEditDesc(ev.target.value)} style={inp(t,{flex:2,minWidth:110,padding:"4px 9px",fontSize:12})}/>
                        <input value={editAmount} onChange={ev=>setEditAmount(ev.target.value)} inputMode="decimal" style={inp(t,{width:85,padding:"4px 9px",fontSize:12})}/>
                        <button onClick={()=>saveExpenseEdit(e.id)} style={btn(t,C3,{fontSize:11,padding:"4px 10px"})}>{t.save}</button>
                        <button onClick={()=>setEditingExpId(null)} style={{background:"none",border:"none",color:"#9B94AD",cursor:"pointer",fontSize:12}}>{t.cancel}</button>
                      </>
                    ):(
                      <>
                        <span style={{flex:1,fontSize:13,fontWeight:500}}>{e.desc}</span>
                        <span style={{fontSize:11,color:"#8ABAB5"}}>{cat?catName(cat):"—"}</span>
                        <span style={{fontSize:13,fontWeight:800,fontFamily:t.fontHead}}>{fmt(e.amount)} {t.currency}</span>
                        {!e.isRecurring&&<button onClick={()=>{setEditingExpId(e.id);setEditDesc(e.desc);setEditAmount(String(e.amount));}} style={{background:"none",border:`1.5px solid ${LINE}`,color:C1,borderRadius:6,padding:"3px 9px",cursor:"pointer",fontSize:11,fontWeight:700}}>{t.edit}</button>}
                        {!e.isRecurring&&<button onClick={()=>setExpenses(expenses.filter(x=>x.id!==e.id))} style={{background:"none",border:"none",color:"#C5C0D4",cursor:"pointer",fontSize:16}}>×</button>}
                      </>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* ── Recurring Expenses ── */}
          <div style={{...S.card,borderTop:`4px solid ${C4}`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <div style={S.h}>{t.recurringTitle}</div>
              <button onClick={()=>setShowRecForm(!showRecForm)} style={btn(t,showRecForm?"#6A9E98":C4,{fontSize:12,color:INK})}>{showRecForm?t.cancel:t.addRecurring}</button>
            </div>
            {showRecForm&&(
              <div className="fade-in" style={{background:PAPER,borderRadius:10,padding:14,marginBottom:14,display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:9}}>
                <input value={recForm.name} onChange={e=>setRecForm({...recForm,name:e.target.value})} placeholder={t.namePh} style={inp(t,{})}/>
                <input value={recForm.amount} onChange={e=>setRecForm({...recForm,amount:e.target.value})} placeholder={t.amountPh} inputMode="decimal" style={inp(t,{})}/>
                <select value={recForm.freqIdx} onChange={e=>setRecForm({...recForm,freqIdx:parseInt(e.target.value)})} style={inp(t,{})}>
                  {t.freqTypes.map((x,i)=><option key={i} value={i}>{x}</option>)}
                </select>
                <select value={recForm.catId} onChange={e=>setRecForm({...recForm,catId:parseInt(e.target.value)})} style={inp(t,{})}>
                  {categories.map(c=><option key={c.id} value={c.id}>{catName(c)}</option>)}
                </select>
                <input type="date" value={recForm.startDate} onChange={e=>setRecForm({...recForm,startDate:e.target.value})} placeholder={t.startDate} style={inp(t,{})}/>
                <input type="date" value={recForm.endDate} onChange={e=>setRecForm({...recForm,endDate:e.target.value})} placeholder={t.endDate} style={inp(t,{})}/>
                <button onClick={addRecurring} style={btn(t,C1)}>{t.save}</button>
              </div>
            )}
            {recurring.length===0&&!showRecForm?(
              <EmptyState emoji="🔁" title={t.noRecurring} t={t}/>
            ):(
              <div style={{display:"flex",flexDirection:"column",gap:9}}>
                {recurring.map(r=>(
                  <div key={r.id} className="fade-in" style={{display:"flex",alignItems:"center",gap:10,border:`1px solid ${LINE}`,borderRadius:10,padding:"10px 13px",flexWrap:"wrap"}}>
                    <span style={{fontSize:16}}>🔁</span>
                    <div style={{flex:1,minWidth:120}}>
                      <span style={{fontWeight:800,fontSize:14,fontFamily:t.fontHead}}>{r.name}</span>
                      <span style={{margin:"0 7px",fontSize:11,background:"#DCF0EE",color:C1,borderRadius:5,padding:"2px 8px",fontWeight:700}}>{t.freqLabels[r.freqIdx]}</span>
                      {r.startDate&&<span style={{fontSize:11,color:"#8ABAB5"}}>{r.startDate}</span>}
                    </div>
                    <span style={{fontSize:15,fontWeight:800,fontFamily:t.fontHead,color:C1}}>{fmt(r.amount)} {t.currency}</span>
                    <button onClick={()=>setRecurring(recurring.map(x=>x.id===r.id?{...x,active:!x.active}:x))} style={{fontSize:11,background:r.active?"#DCF0EE":"#FFF0F1",color:r.active?C1:CORAL,border:"none",borderRadius:6,padding:"3px 9px",cursor:"pointer",fontWeight:700}}>
                      {r.active?t.active:t.inactive}
                    </button>
                    <button onClick={()=>setRecurring(recurring.filter(x=>x.id!==r.id))} style={{background:"none",border:"none",color:"#C0D8D5",cursor:"pointer",fontSize:16}}>×</button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* ── Bank Accounts ── */}
          <div style={{...S.card,borderTop:`4px solid ${C1}`}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14,flexWrap:"wrap",gap:9}}>
              <div>
                <div style={{fontFamily:t.fontHead,fontSize:16,fontWeight:800}}>{t.bankTitle}</div>
                <div style={{fontSize:12,color:"#6A9E98",marginTop:2}}>
                  {t.bankCount}: {banks.length} · {t.totalBankBalance}: <span style={{fontWeight:800,color:C1}}>{fmt(totalBankBalance)} {t.currency}</span>
                </div>
              </div>
              <button onClick={()=>{setShowBankForm(!showBankForm);setEditingBankId(null);}} style={btn(t,showBankForm?"#6A9E98":C1,{fontSize:12})}>{showBankForm?t.cancel:t.addBank}</button>
            </div>
            {showBankForm&&(
              <div className="bank-in" style={{background:PAPER,borderRadius:11,padding:14,marginBottom:14,display:"flex",gap:9,flexWrap:"wrap",alignItems:"center"}}>
                <select value={bankForm.name} onChange={e=>setBankForm({...bankForm,name:e.target.value})} style={inp(t,{flex:"2 1 160px"})}>
                  <option value="">{t.bankNamePh}</option>
                  {t.egyptBanks.map((b,i)=><option key={i} value={b}>{b}</option>)}
                </select>
                <input value={bankForm.balance} onChange={e=>setBankForm({...bankForm,balance:e.target.value})} placeholder={t.bankBalancePh} inputMode="decimal" style={inp(t,{flex:"1 1 130px"})}/>
                <button onClick={addBank} style={btn(t,C3,{fontSize:12})}>{t.save}</button>
              </div>
            )}
            {banks.length===0&&!showBankForm?(
              <EmptyState emoji="🏦" title={t.esBanks} action={t.esBanksAction} onAction={()=>setShowBankForm(true)} t={t}/>
            ):(
              <div style={{display:"flex",flexDirection:"column",gap:9}}>
                {banks.map((b,idx)=>{
                  const isRemoving=removingBankId===b.id,isEditing=editingBankId===b.id;
                  const barColor=[C1,C3,C2,C4,"#2E86DE",AMBER][idx%6];
                  return(
                    <div key={b.id} className={isRemoving?"bank-out":"bank-in"} style={{border:`1.5px solid ${isEditing?C1:LINE}`,borderRadius:11,padding:"11px 14px",background:isEditing?"#F5FEFC":CARD,boxShadow:isEditing?`0 0 0 3px rgba(44,152,160,0.12)`:"none",transition:"border-color .22s,box-shadow .22s,background .22s"}}>
                      {isEditing?(
                        <div style={{display:"flex",gap:9,flexWrap:"wrap",alignItems:"center"}}>
                          <select value={editBankName} onChange={e=>setEditBankName(e.target.value)} style={inp(t,{flex:"2 1 140px",fontSize:12})}>
                            {t.egyptBanks.map((bn,i)=><option key={i} value={bn}>{bn}</option>)}
                          </select>
                          <input value={editBankBalance} onChange={e=>setEditBankBalance(e.target.value)} inputMode="decimal" style={inp(t,{flex:"1 1 110px",fontSize:12})}/>
                          <button onClick={()=>saveBankEdit(b.id)} style={btn(t,C1,{fontSize:11,padding:"6px 12px"})}>{t.save}</button>
                          <button onClick={()=>setEditingBankId(null)} style={{background:"none",border:"none",color:"#8ABAB5",cursor:"pointer",fontSize:12}}>{t.cancel}</button>
                        </div>
                      ):(
                        <div style={{display:"flex",alignItems:"center",gap:11,flexWrap:"wrap"}}>
                          <div style={{width:34,height:34,borderRadius:9,background:`linear-gradient(135deg,${barColor},${barColor}99)`,flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center",fontSize:15}}>🏦</div>
                          <div style={{flex:1,minWidth:90}}>
                            <div style={{fontWeight:800,fontSize:14,fontFamily:t.fontHead}}>{b.name}</div>
                            <div style={{height:4,background:LINE,borderRadius:3,marginTop:5,overflow:"hidden"}}>
                              <div style={{height:"100%",width:totalBankBalance>0?`${Math.min((b.balance/totalBankBalance)*100,100)}%`:"0%",background:`linear-gradient(90deg,${barColor},${barColor}BB)`,borderRadius:3,transition:"width .45s"}}/>
                            </div>
                            <div style={{fontSize:10,color:"#8ABAB5",marginTop:2}}>{totalBankBalance>0?Math.round((b.balance/totalBankBalance)*100):0}% {t.ofTotal}</div>
                          </div>
                          <div style={{fontSize:17,fontWeight:800,fontFamily:t.fontHead,color:C1,whiteSpace:"nowrap"}}>{fmt(b.balance)} <span style={{fontSize:11,fontWeight:600,color:"#8ABAB5"}}>{t.currency}</span></div>
                          <button onClick={()=>{setEditingBankId(b.id);setEditBankName(b.name);setEditBankBalance(String(b.balance));}} style={{background:"none",border:`1.5px solid ${LINE}`,color:C1,borderRadius:7,padding:"4px 11px",cursor:"pointer",fontSize:11,fontWeight:700}}>{t.edit}</button>
                          <button onClick={()=>removeBank(b.id)} style={{background:"none",border:"none",color:"#C0D8D5",cursor:"pointer",fontSize:17}}>×</button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            {banks.length>1&&(
              <div style={{marginTop:14,paddingTop:12,borderTop:`1.5px solid ${LINE}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <span style={{fontWeight:700,fontSize:13,color:"#4A7A75"}}>{t.totalBankBalance}</span>
                <span style={{fontWeight:900,fontSize:20,fontFamily:t.fontHead,color:C1}}>{fmt(totalBankBalance)} <span style={{fontSize:12,fontWeight:600,color:"#8ABAB5"}}>{t.currency}</span></span>
              </div>
            )}
          </div>

          {/* ── Net Worth ── */}
          <div style={{...S.card,borderTop:`4px solid ${netWorth>=0?C1:CORAL}`}}>
            <div style={{...S.h,marginBottom:14}}>{t.netWorthTitle}</div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(130px,1fr))",gap:11}}>
              {[{l:t.totalCash,v:totalBankBalance,c:C1},{l:t.totalInvested,v:totalInvestments,c:C3},{l:t.totalDebtsLbl,v:totalDebtRemaining,c:CORAL}].map((k,i)=>(
                <div key={i} style={{background:PAPER,borderRadius:10,padding:12,textAlign:"center"}}>
                  <div style={{fontSize:11,color:"#6A9E98",marginBottom:4}}>{k.l}</div>
                  <div style={{fontSize:16,fontWeight:800,color:k.c,fontFamily:t.fontHead}}>{fmt(k.v)} <span style={{fontSize:10}}>{t.currency}</span></div>
                </div>
              ))}
            </div>
            <div style={{marginTop:14,paddingTop:12,borderTop:`1.5px solid ${LINE}`,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
              <span style={{fontFamily:t.fontHead,fontSize:15,fontWeight:800}}>{t.netWorth}</span>
              <span style={{fontFamily:t.fontHead,fontSize:24,fontWeight:900,color:netWorth>=0?C1:CORAL}}>
                {netWorth>=0?"+":""}{fmt(netWorth)} <span style={{fontSize:13,fontWeight:600,color:"#8ABAB5"}}>{t.currency}</span>
              </span>
            </div>
          </div>
        </>}

        {/* ════ TAB 2: INSTALLMENTS ════ */}
        {activeTab===2&&<>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:12}}>
            {[{l:t.instTotalMonth,v:fmt(totalInstThisMonth)+" "+t.currency,c:CORAL},{l:t.instCount,v:fmt(installments.length),c:C1},{l:t.totalDebt,v:fmt(totalDebtRemaining)+" "+t.currency,c:AMBER}]
              .map((k,i)=>(
                <div key={i} style={{...S.card,textAlign:"center",padding:14,borderTop:`4px solid ${k.c}`}}>
                  <div style={{fontSize:11,color:"#6A9E98",marginBottom:5}}>{k.l}</div>
                  <div style={{fontSize:18,fontWeight:800,color:k.c,fontFamily:t.fontHead}}>{k.v}</div>
                </div>
              ))}
          </div>
          <div style={S.card}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <div style={S.h}>{t.instTitle}</div>
              <button onClick={()=>setShowInstForm(!showInstForm)} style={btn(t,showInstForm?"#6A9E98":C1,{fontSize:12})}>{showInstForm?t.cancel:t.addBtn}</button>
            </div>
            {showInstForm&&(
              <div className="fade-in" style={{background:PAPER,borderRadius:10,padding:14,marginBottom:14,display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:9}}>
                <input value={instForm.name} onChange={e=>setInstForm({...instForm,name:e.target.value})} placeholder={t.instNamePh} style={inp(t,{})}/>
                <select value={instForm.typeIdx} onChange={e=>setInstForm({...instForm,typeIdx:parseInt(e.target.value)})} style={inp(t,{})}>
                  {t.instTypes.map((x,i)=><option key={i} value={i}>{x}</option>)}
                </select>
                <input value={instForm.monthlyAmount} onChange={e=>setInstForm({...instForm,monthlyAmount:e.target.value})} placeholder={t.monthlyPh} inputMode="decimal" style={inp(t,{})}/>
                <input value={instForm.totalMonths} onChange={e=>setInstForm({...instForm,totalMonths:e.target.value})} placeholder={t.totalMonthsPh} inputMode="numeric" style={inp(t,{})}/>
                <input value={instForm.paidMonths} onChange={e=>setInstForm({...instForm,paidMonths:e.target.value})} placeholder={t.paidMonthsPh} inputMode="numeric" style={inp(t,{})}/>
                <select value={instForm.startMonth} onChange={e=>setInstForm({...instForm,startMonth:parseInt(e.target.value)})} style={inp(t,{})}>
                  {t.months.map((m,i)=><option key={i} value={i}>{m}</option>)}
                </select>
                <button onClick={()=>{const amt=parseFloat(instForm.monthlyAmount),months=parseInt(instForm.totalMonths);if(!instForm.name.trim()||isNaN(amt)||isNaN(months))return;setInstallments([...installments,{...instForm,id:Date.now(),monthlyAmount:amt,totalMonths:months,paidMonths:parseInt(instForm.paidMonths)||0}]);setInstForm({name:"",typeIdx:0,monthlyAmount:"",totalMonths:"",paidMonths:"0",startMonth:NOW_M,startYear:NOW_Y});setShowInstForm(false);}} style={btn(t,C3)}>{t.save}</button>
              </div>
            )}
            <div style={{display:"flex",flexDirection:"column",gap:11}}>
              {installments.map(inst=>{
                const remaining=inst.totalMonths-inst.paidMonths,pct=Math.round((inst.paidMonths/inst.totalMonths)*100);
                const due=instThisMonth.find(i=>i.id===inst.id);
                const bcs=[{bg:"#DCF0EE",c:C1},{bg:"#D6F5ED",c:C3},{bg:"#FFF4E0",c:AMBER},{bg:"#FDECEA",c:CORAL}];
                const bc=bcs[inst.typeIdx%4];
                return(
                  <div key={inst.id} className="fade-in" style={{border:`1px solid ${LINE}`,borderRadius:11,padding:13}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:7,flexWrap:"wrap",gap:7}}>
                      <div>
                        <span style={{fontWeight:800,fontSize:14,fontFamily:t.fontHead}}>{inst.name}</span>
                        <span style={{margin:"0 7px",fontSize:11,background:bc.bg,color:bc.c,borderRadius:5,padding:"2px 9px",fontWeight:700}}>{t.instTypes[inst.typeIdx]}</span>
                        {due&&<span style={{fontSize:11,background:"#FDECEA",color:CORAL,borderRadius:5,padding:"2px 9px",fontWeight:700}}>{t.dueIn(t.months[selectedMonth])}</span>}
                      </div>
                      <div style={{textAlign:t.dir==="rtl"?"left":"right"}}>
                        <div style={{fontSize:15,fontWeight:800,color:CORAL,fontFamily:t.fontHead}}>{fmt(inst.monthlyAmount)} {t.perMonth}</div>
                        <div style={{fontSize:11,color:"#8ABAB5"}}>{t.remaining}: {fmt(remaining*inst.monthlyAmount)} {t.currency}</div>
                      </div>
                    </div>
                    <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"#8ABAB5",marginBottom:5}}>
                      <span>{fmt(inst.paidMonths)} {t.paidM}</span><span>{fmt(remaining)} {t.remainM}</span><span>{fmt(pct)}%</span>
                    </div>
                    <div style={{height:8,background:"#DCF0EC",borderRadius:5,overflow:"hidden"}}>
                      <div className="progress-bar" style={{height:"100%",width:`${pct}%`,background:pct>75?C3:pct>40?AMBER:C1,borderRadius:5,transition:"width .4s"}}/>
                    </div>
                    <div style={{display:"flex",justifyContent:"space-between",marginTop:9,alignItems:"center"}}>
                      <span style={{fontSize:11,color:"#8ABAB5"}}>{t.started}: {t.months[inst.startMonth]} {inst.startYear}</span>
                      <button onClick={()=>setInstallments(installments.map(i=>i.id===inst.id?{...i,paidMonths:Math.min(i.paidMonths+1,i.totalMonths)}:i))} style={{fontSize:11,background:C3,border:"none",color:"#fff",borderRadius:7,padding:"4px 11px",cursor:"pointer",fontWeight:700,fontFamily:t.fontHead}}>{t.paidBtn}</button>
                      <button onClick={()=>setInstallments(installments.filter(i=>i.id!==inst.id))} style={{fontSize:11,background:"none",border:"none",color:"#C0D8D5",cursor:"pointer"}}>{t.delete}</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>}

        {/* ════ TAB 3: INVESTMENTS ════ */}
        {activeTab===3&&<>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:12}}>
            {[{l:t.totalInvested,v:fmt(totalInvestments)+" "+t.currency,c:C3},{l:t.expectedReturn,v:fmt(totalExpectedReturn)+" "+t.currency,c:C1},{l:t.invCount,v:fmt(investments.length),c:AMBER}]
              .map((k,i)=>(
                <div key={i} style={{...S.card,textAlign:"center",padding:14,borderTop:`4px solid ${k.c}`}}>
                  <div style={{fontSize:11,color:"#6A9E98",marginBottom:5}}>{k.l}</div>
                  <div style={{fontSize:18,fontWeight:800,color:k.c,fontFamily:t.fontHead}}>{k.v}</div>
                </div>
              ))}
          </div>
          <div style={S.card}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <div style={S.h}>{t.invTitle}</div>
              <button onClick={()=>setShowInvForm(!showInvForm)} style={btn(t,showInvForm?"#6A9E98":C3,{fontSize:12})}>{showInvForm?t.cancel:t.addBtn}</button>
            </div>
            {showInvForm&&(
              <div className="fade-in" style={{background:PAPER,borderRadius:10,padding:14,marginBottom:14,display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:9}}>
                <input value={invForm.name} onChange={e=>setInvForm({...invForm,name:e.target.value})} placeholder={t.namePh} style={inp(t,{})}/>
                <select value={invForm.typeIdx} onChange={e=>setInvForm({...invForm,typeIdx:parseInt(e.target.value)})} style={inp(t,{})}>
                  {t.invTypes.map((x,i)=><option key={i} value={i}>{x}</option>)}
                </select>
                <input value={invForm.principal} onChange={e=>setInvForm({...invForm,principal:e.target.value})} placeholder={t.principalPh} inputMode="decimal" style={inp(t,{})}/>
                <input value={invForm.returnRate} onChange={e=>setInvForm({...invForm,returnRate:e.target.value})} placeholder={t.ratePh} inputMode="decimal" style={inp(t,{})}/>
                <input value={invForm.durationMonths} onChange={e=>setInvForm({...invForm,durationMonths:e.target.value})} placeholder={t.durationPh} inputMode="numeric" style={inp(t,{})}/>
                <select value={invForm.startMonth} onChange={e=>setInvForm({...invForm,startMonth:parseInt(e.target.value)})} style={inp(t,{})}>
                  {t.months.map((m,i)=><option key={i} value={i}>{m}</option>)}
                </select>
                <button onClick={()=>{const p=parseFloat(invForm.principal),r=parseFloat(invForm.returnRate),d=parseInt(invForm.durationMonths);if(!invForm.name.trim()||isNaN(p)||isNaN(r)||isNaN(d))return;setInvestments([...investments,{...invForm,id:Date.now(),principal:p,returnRate:r,durationMonths:d}]);setInvForm({name:"",typeIdx:0,principal:"",returnRate:"",durationMonths:"",startMonth:NOW_M,startYear:NOW_Y});setShowInvForm(false);}} style={btn(t,C3)}>{t.save}</button>
              </div>
            )}
            <div style={{display:"flex",flexDirection:"column",gap:11}}>
              {investments.map(inv=>{
                const elapsed=Math.max(0,Math.min((NOW_Y*12+NOW_M)-(inv.startYear*12+inv.startMonth),inv.durationMonths));
                const pct=Math.round((elapsed/inv.durationMonths)*100);
                const totalRet=inv.principal*inv.returnRate/100*inv.durationMonths/12;
                const monthlyRet=inv.principal*inv.returnRate/100/12;
                const endM=(inv.startMonth+inv.durationMonths)%12;
                const endY=inv.startYear+Math.floor((inv.startMonth+inv.durationMonths)/12);
                return(
                  <div key={inv.id} className="fade-in" style={{border:`1px solid ${LINE}`,borderRadius:11,padding:13}}>
                    <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:7,flexWrap:"wrap",gap:7}}>
                      <div>
                        <span style={{fontWeight:800,fontSize:14,fontFamily:t.fontHead}}>{inv.name}</span>
                        <span style={{margin:"0 7px",fontSize:11,background:"#D6F5EE",color:C2,borderRadius:5,padding:"2px 9px",fontWeight:700}}>{t.invTypes[inv.typeIdx]}</span>
                      </div>
                      <div style={{textAlign:t.dir==="rtl"?"left":"right"}}>
                        <div style={{fontSize:15,fontWeight:800,color:C3,fontFamily:t.fontHead}}>{fmt(inv.principal)} {t.currency}</div>
                        <div style={{fontSize:11,color:"#8ABAB5"}}>{t.monthlyReturn}: ~{fmt(monthlyRet)} {t.currency}</div>
                      </div>
                    </div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:7,marginBottom:9,background:PAPER,borderRadius:9,padding:9}}>
                      <div style={{textAlign:"center"}}><div style={{fontSize:10,color:"#8ABAB5"}}>{t.annualReturn}</div><div style={{fontWeight:800,color:C1}}>{inv.returnRate}%</div></div>
                      <div style={{textAlign:"center"}}><div style={{fontSize:10,color:"#8ABAB5"}}>{t.totalReturn}</div><div style={{fontWeight:800,color:C3}}>{fmt(totalRet)} {t.currency}</div></div>
                      <div style={{textAlign:"center"}}><div style={{fontSize:10,color:"#8ABAB5"}}>{t.endsAt}</div><div style={{fontWeight:800}}>{t.months[endM]} {endY}</div></div>
                    </div>
                    <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:"#8ABAB5",marginBottom:5}}>
                      <span>{t.startedF}: {t.months[inv.startMonth]} {inv.startYear}</span><span>{fmt(pct)}% {t.ofDuration}</span><span>{fmt(inv.durationMonths)} {t.totalMonthsLbl}</span>
                    </div>
                    <div style={{height:8,background:"#DCF0EC",borderRadius:5,overflow:"hidden"}}>
                      <div className="progress-bar" style={{height:"100%",width:`${pct}%`,background:`linear-gradient(90deg,${C1},${C3})`,borderRadius:5,transition:"width .4s"}}/>
                    </div>
                    <div style={{display:"flex",justifyContent:"flex-end",marginTop:8}}>
                      <button onClick={()=>setInvestments(investments.filter(i=>i.id!==inv.id))} style={{fontSize:11,background:"none",border:"none",color:"#C0D8D5",cursor:"pointer"}}>{t.delete}</button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </>}

        {/* ════ TAB 4: GOALS ════ */}
        {activeTab===4&&<>
          {/* KPI row */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:12}}>
            {[
              {l:t.goalsTitle,v:String(goals.filter(g=>g.status===0).length),c:C1},
              {l:t.goalStatuses[1],v:String(goals.filter(g=>g.status===1).length),c:C3},
              {l:t.savingsAmount,v:fmt(savingsAmount)+" "+t.currency,c:AMBER},
            ].map((k,i)=>(
              <div key={i} style={{...S.card,textAlign:"center",padding:14,borderTop:`4px solid ${k.c}`}}>
                <div style={{fontSize:11,color:"#6A9E98",marginBottom:5}}>{k.l}</div>
                <div style={{fontSize:18,fontWeight:800,color:k.c,fontFamily:t.fontHead}}>{k.v}</div>
              </div>
            ))}
          </div>

          {/* goals card */}
          <div style={S.card}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14}}>
              <div style={S.h}>{t.goalsTitle}</div>
              <button onClick={()=>{setShowGoalForm(!showGoalForm);setEditingGoalId(null);setGoalForm({name:"",target:"",saved:"",date:"",priority:0,notes:"",status:0});}} style={btn(t,showGoalForm?"#6A9E98":C1,{fontSize:12})}>{showGoalForm?t.cancel:t.addGoal}</button>
            </div>

            {/* add/edit form */}
            {showGoalForm&&(
              <div className="fade-in" style={{background:PAPER,borderRadius:11,padding:14,marginBottom:16,display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:10}}>
                <input value={goalForm.name} onChange={e=>setGoalForm({...goalForm,name:e.target.value})} placeholder={t.goalName} style={inp(t,{})}/>
                <input value={goalForm.target} onChange={e=>setGoalForm({...goalForm,target:e.target.value})} placeholder={t.goalTarget} inputMode="decimal" style={inp(t,{})}/>
                <input value={goalForm.saved} onChange={e=>setGoalForm({...goalForm,saved:e.target.value})} placeholder={t.goalSaved} inputMode="decimal" style={inp(t,{})}/>
                <input type="date" value={goalForm.date} onChange={e=>setGoalForm({...goalForm,date:e.target.value})} placeholder={t.goalDate} style={inp(t,{})}/>
                <select value={goalForm.priority} onChange={e=>setGoalForm({...goalForm,priority:parseInt(e.target.value)})} style={inp(t,{})}>
                  {t.priorities.map((p,i)=><option key={i} value={i}>{p}</option>)}
                </select>
                <select value={goalForm.status} onChange={e=>setGoalForm({...goalForm,status:parseInt(e.target.value)})} style={inp(t,{})}>
                  {t.goalStatuses.map((s,i)=><option key={i} value={i}>{s}</option>)}
                </select>
                <input value={goalForm.notes} onChange={e=>setGoalForm({...goalForm,notes:e.target.value})} placeholder={t.goalNotes} style={inp(t,{gridColumn:"span 2"})}/>
                <button onClick={saveGoal} style={btn(t,C1)}>{t.save}</button>
              </div>
            )}

            {goals.length===0&&!showGoalForm?(
              <EmptyState emoji="🎯" title={t.esGoals} action={t.esGoalsAction} onAction={()=>setShowGoalForm(true)} t={t}/>
            ):(
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(290px,1fr))",gap:14}}>
                {goals.map(g=>{
                  const pct=g.target>0?Math.min(g.saved/g.target*100,100):0;
                  const rem=Math.max(g.target-g.saved,0);
                  const moSav=savingsAmount>50?savingsAmount:0;
                  const moToComplete=moSav>0&&rem>0?Math.ceil(rem/moSav):null;
                  const estDate=moToComplete?new Date(NOW_Y,NOW_M+moToComplete,1).toLocaleDateString(t.locale,{month:"long",year:"numeric"}):null;
                  const pc=t.prioColors[g.priority];
                  const barGrad=pct>=100?`linear-gradient(90deg,${C3},${C4})`:pct>=75?`linear-gradient(90deg,${C1},${C3})`:pct>=50?AMBER:CORAL;
                  return(
                    <div key={g.id} className="goal-card" style={{...S.card,padding:16,borderTop:`3px solid ${pc}`,cursor:"default"}}>
                      {/* header */}
                      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:9}}>
                        <div style={{flex:1,minWidth:0}}>
                          <div style={{fontWeight:800,fontSize:15,fontFamily:t.fontHead,marginBottom:4}}>{g.name}</div>
                          <div style={{display:"flex",gap:5,flexWrap:"wrap"}}>
                            <span style={{fontSize:10,background:pc+"22",color:pc,borderRadius:4,padding:"2px 8px",fontWeight:700}}>{t.priorities[g.priority]}</span>
                            <span style={{fontSize:10,background:"#F0FAF8",color:C1,borderRadius:4,padding:"2px 8px",fontWeight:700}}>{t.goalStatuses[g.status]}</span>
                          </div>
                        </div>
                        <div style={{display:"flex",gap:5,flexShrink:0}}>
                          <button onClick={()=>{setEditingGoalId(g.id);setGoalForm({...g,target:String(g.target),saved:String(g.saved)});setShowGoalForm(true);setActiveTab(4);}} style={{background:"none",border:`1px solid ${LINE}`,color:C1,borderRadius:6,padding:"3px 9px",cursor:"pointer",fontSize:11,fontWeight:700}}>{t.edit}</button>
                          <button onClick={()=>setGoals(goals.filter(x=>x.id!==g.id))} style={{background:"none",border:"none",color:"#C0D8D5",cursor:"pointer",fontSize:16,lineHeight:1}}>×</button>
                        </div>
                      </div>

                      {/* amounts grid */}
                      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:11}}>
                        <div style={{background:PAPER,borderRadius:9,padding:9,textAlign:"center"}}>
                          <div style={{fontSize:9,color:"#6A9E98",marginBottom:2}}>Target</div>
                          <div style={{fontSize:15,fontWeight:800,fontFamily:t.fontHead,color:C1}}>{fmt(g.target)} {t.currency}</div>
                        </div>
                        <div style={{background:PAPER,borderRadius:9,padding:9,textAlign:"center"}}>
                          <div style={{fontSize:9,color:"#6A9E98",marginBottom:2}}>{t.goalRemaining}</div>
                          <div style={{fontSize:15,fontWeight:800,fontFamily:t.fontHead,color:rem>0?CORAL:C3}}>{fmt(rem)} {t.currency}</div>
                        </div>
                      </div>

                      {/* progress bar */}
                      <div style={{display:"flex",justifyContent:"space-between",fontSize:11,marginBottom:5}}>
                        <span style={{color:"#6A9E98",fontWeight:600}}>{t.goalProgress}</span>
                        <span style={{fontWeight:900,color:pct>=100?C3:pct>=75?C1:pct>=50?AMBER:CORAL,fontFamily:t.fontHead}}>{pct.toFixed(1)}%</span>
                      </div>
                      <div style={{height:10,background:"#DCF0EC",borderRadius:6,overflow:"hidden",marginBottom:10}}>
                        <div className="progress-bar" style={{height:"100%",width:`${pct}%`,background:barGrad,borderRadius:6,transition:"width .5s cubic-bezier(.4,0,.2,1)"}}/>
                      </div>

                      {/* meta info */}
                      {g.date&&<div style={{fontSize:10,color:"#8ABAB5",marginBottom:4}}>🗓 {new Date(g.date).toLocaleDateString(t.locale,{day:"numeric",month:"long",year:"numeric"})}</div>}
                      {estDate&&moToComplete&&<div style={{fontSize:10,color:"#6A9E98",marginBottom:4}}>⏱ {t.goalEstimate}: <strong>{estDate}</strong> ({t.moToComplete(moToComplete)})</div>}
                      {g.notes&&<div style={{fontSize:11,color:"#8ABAB5",marginBottom:8,fontStyle:"italic",lineHeight:1.4}}>{g.notes}</div>}

                      {/* allocate */}
                      {g.status===0&&(
                        allocGoalId===g.id?(
                          <div className="fade-in" style={{display:"flex",gap:7,marginTop:6}}>
                            <input value={allocAmt} onChange={e=>setAllocAmt(e.target.value)} placeholder={t.allocPh} inputMode="decimal" style={inp(t,{flex:1,fontSize:12,padding:"6px 9px"})}/>
                            <button onClick={()=>allocateToGoal(g.id)} style={btn(t,C3,{fontSize:11,padding:"6px 12px"})}>{t.save}</button>
                            <button onClick={()=>setAllocGoalId(null)} style={{background:"none",border:"none",color:"#8ABAB5",cursor:"pointer",fontSize:11}}>{t.cancel}</button>
                          </div>
                        ):(
                          <button onClick={()=>{setAllocGoalId(g.id);setAllocAmt("");}} style={{...btn(t,pct>=100?C3:C1,{fontSize:12,width:"100%",padding:"8px"}),marginTop:6}}>
                            {pct>=100?"🎉 "+t.goalStatuses[1]:t.allocate}
                          </button>
                        )
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </>}

        {/* ════ TAB 5: ANALYTICS ════ */}
        {activeTab===5&&<>
          {/* ── KPI stats ── */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:12}}>
            {[
              {l:t.avgMonthSpend,v:fmt(yearlyStats.avgSpend),c:CORAL,suf:t.currency},
              {l:t.avgMonthInc,v:fmt(yearlyStats.avgInc),c:C1,suf:t.currency},
              {l:t.totYearSav,v:fmt(yearlyStats.totSav),c:yearlyStats.totSav>=0?C3:CORAL,suf:t.currency},
              {l:t.yearSavRate,v:fmtPct(yearlyStats.savRate),c:yearlyStats.savRate>=20?C1:yearlyStats.savRate>=10?AMBER:CORAL,suf:""},
              {l:t.highSpendMonth,v:yearlyStats.maxSpM?.fullName||"—",c:AMBER,suf:""},
              {l:t.highIncMonth,v:yearlyStats.maxIncM?.fullName||"—",c:C2,suf:""},
            ].map((k,i)=>(
              <div key={i} style={{...S.card,textAlign:"center",padding:14,borderTop:`4px solid ${k.c}`}}>
                <div style={{fontSize:10,color:"#6A9E98",marginBottom:4,lineHeight:1.3}}>{k.l}</div>
                <div style={{fontSize:16,fontWeight:800,color:k.c,fontFamily:t.fontHead,lineHeight:1.2}}>{k.v} <span style={{fontSize:10,fontWeight:600,color:"#8ABAB5"}}>{k.suf}</span></div>
              </div>
            ))}
          </div>

          {/* ── Income vs Expenses bar chart ── */}
          <div style={S.card}>
            <div style={{...S.h,marginBottom:14}}>{t.incVsExp} — {NOW_Y}</div>
            <div style={{height:280}} dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={yearlyStats.months} margin={{top:5,right:8,left:8,bottom:5}}>
                  <CartesianGrid strokeDasharray="3 3" stroke={LINE}/>
                  <XAxis dataKey="name" tick={{fontSize:10}}/>
                  <YAxis tick={{fontSize:10}} tickFormatter={v=>fmt(v)}/>
                  <Tooltip formatter={(v,n)=>[`${fmt(v)} ${t.currency}`,n]} contentStyle={{borderRadius:10,border:`1px solid ${LINE}`,fontSize:12}}/>
                  <Legend iconType="circle" iconSize={9}/>
                  <Bar dataKey="inc" name={t.incomeKey} fill={C2} radius={[5,5,0,0]}/>
                  <Bar dataKey="total" name={t.expensesKey} fill={CORAL} radius={[5,5,0,0]}/>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* ── Monthly trend (savings) line chart ── */}
          <div style={S.card}>
            <div style={{...S.h,marginBottom:14}}>{t.monthlyTrend}</div>
            <div style={{height:220}} dir="ltr">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={yearlyStats.months.filter((_,i)=>i<=NOW_M)} margin={{top:5,right:8,left:8,bottom:5}}>
                  <defs>
                    <linearGradient id="savGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={C1} stopOpacity={0.25}/>
                      <stop offset="95%" stopColor={C1} stopOpacity={0.02}/>
                    </linearGradient>
                    <linearGradient id="incGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={C3} stopOpacity={0.2}/>
                      <stop offset="95%" stopColor={C3} stopOpacity={0.02}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke={LINE}/>
                  <XAxis dataKey="name" tick={{fontSize:10}}/>
                  <YAxis tick={{fontSize:10}} tickFormatter={v=>fmt(v)}/>
                  <Tooltip formatter={(v,n)=>[`${fmt(v)} ${t.currency}`,n]} contentStyle={{borderRadius:10,border:`1px solid ${LINE}`,fontSize:12}}/>
                  <Legend iconType="circle" iconSize={9}/>
                  <Area type="monotone" dataKey="inc" name={t.incomeKey} stroke={C3} fill="url(#incGrad)" strokeWidth={2} dot={{r:3,fill:C3}}/>
                  <Area type="monotone" dataKey="net" name={t.savingsAmount} stroke={C1} fill="url(#savGrad)" strokeWidth={2.5} dot={{r:3,fill:C1}}/>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* ── Net Worth growth line chart ── */}
          {yearlyStats.nwGrowth.some(m=>m.nw!==null)&&(
            <div style={S.card}>
              <div style={{...S.h,marginBottom:14}}>{t.netWorthGrowth}</div>
              <div style={{height:200}} dir="ltr">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={yearlyStats.nwGrowth.filter(m=>m.nw!==null)} margin={{top:5,right:8,left:8,bottom:5}}>
                    <defs>
                      <linearGradient id="nwGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor={C1} stopOpacity={0.15}/>
                        <stop offset="95%" stopColor={C1} stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke={LINE}/>
                    <XAxis dataKey="name" tick={{fontSize:10}}/>
                    <YAxis tick={{fontSize:10}} tickFormatter={v=>fmt(v)}/>
                    <Tooltip formatter={(v,n)=>[`${fmt(v)} ${t.currency}`,n]} contentStyle={{borderRadius:10,border:`1px solid ${LINE}`,fontSize:12}}/>
                    <Line type="monotone" dataKey="nw" name={t.netWorthGrowth} stroke={C1} strokeWidth={2.5} dot={{r:4,fill:C1,strokeWidth:2,stroke:"#fff"}} activeDot={{r:6}}/>
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          {/* ── Category ranking ── */}
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:16}}>
            <div style={S.card}>
              <div style={{...S.h,marginBottom:14}}>{t.catRanking}</div>
              {yearlyStats.catTotals.filter(c=>c.total>0).length===0?(
                <div style={{color:"#8ABAB5",fontSize:13,textAlign:"center",padding:"20px 0"}}>{t.noData}</div>
              ):yearlyStats.catTotals.filter(c=>c.total>0).map((c,i)=>{
                const max=yearlyStats.catTotals[0].total||1;
                return(
                  <div key={i} style={{marginBottom:11}}>
                    <div style={{display:"flex",justifyContent:"space-between",fontSize:12,marginBottom:4}}>
                      <span style={{fontWeight:700}}>{i===0?"🥇 ":i===1?"🥈 ":i===2?"🥉 ":""}{c.name}</span>
                      <span style={{fontWeight:800,color:PALETTE[i%PALETTE.length],fontFamily:t.fontHead}}>{fmt(c.total)} {t.currency}</span>
                    </div>
                    <div style={{height:8,background:"#DCF0EC",borderRadius:5,overflow:"hidden"}}>
                      <div className="progress-bar" style={{height:"100%",width:`${(c.total/max)*100}%`,background:PALETTE[i%PALETTE.length],borderRadius:5}}/>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ── Monthly cards ── */}
            <div style={S.card}>
              <div style={{...S.h,marginBottom:14}}>{t.yearSummary(NOW_Y)}</div>
              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:9}}>
                {yearlyStats.months.map((m,i)=>{
                  const isCur=i===NOW_M,isFut=i>NOW_M;
                  return(
                    <div key={i} className="month-card" onClick={()=>{setSelectedMonth(i);setActiveTab(1);}} style={{
                      borderRadius:10,padding:"9px 11px",cursor:"pointer",
                      background:isCur?C1:isFut?PAPER:"#F5FEFC",
                      border:`1px solid ${isCur?C1:LINE}`,
                      opacity:isFut?.55:1,
                    }}>
                      <div style={{fontFamily:t.fontHead,fontWeight:800,fontSize:12,color:isCur?"#fff":INK,marginBottom:3}}>
                        {m.fullName.slice(0,3)}{isCur&&<span style={{fontSize:8,marginRight:4,color:C4}}> ●</span>}
                      </div>
                      <div style={{fontSize:11,fontWeight:800,fontFamily:t.fontHead,color:isCur?"#fff":m.net>=0?C1:CORAL}}>
                        {m.net>0?"+":""}{isFut?"—":fmt(m.net)}
                      </div>
                      {!isFut&&m.total>0&&<div style={{fontSize:9,color:isCur?"rgba(255,255,255,0.75)":"#8ABAB5",marginTop:2}}>{fmt(m.total)}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ── Top income sources ── */}
          {incomes.length>0&&(
            <div style={S.card}>
              <div style={{...S.h,marginBottom:14}}>{t.topIncSrc}</div>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:10}}>
                {[...incomes].sort((a,b)=>b.amount-a.amount).slice(0,6).map((inc,i)=>(
                  <div key={inc.id} style={{background:PAPER,borderRadius:10,padding:12,display:"flex",alignItems:"center",gap:10}}>
                    <div style={{width:36,height:36,borderRadius:9,background:`linear-gradient(135deg,${PALETTE[i%PALETTE.length]},${PALETTE[i%PALETTE.length]}99)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,flexShrink:0}}>
                      {["💼","💻","🏠","📈","🏦","💰"][i%6]}
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontWeight:700,fontSize:12,marginBottom:2,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{inc.name}</div>
                      <div style={{fontSize:13,fontWeight:800,color:PALETTE[i%PALETTE.length],fontFamily:t.fontHead}}>{fmt(inc.amount)} {t.currency}</div>
                    </div>
                    <span style={{fontSize:10,background:`${PALETTE[i%PALETTE.length]}22`,color:PALETTE[i%PALETTE.length],borderRadius:4,padding:"2px 7px",fontWeight:700,flexShrink:0}}>
                      {inc.recurring?t.recurring:t.oneTime}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>}

      </div>
    </div>
  );
}

function inp(t,extra){return{border:`1.5px solid ${LINE}`,borderRadius:10,padding:"8px 11px",fontSize:13,background:"#FAFFFE",color:INK,outline:"none",fontFamily:t.fontBody,textAlign:t.dir==="rtl"?"right":"left",transition:"border-color .22s,box-shadow .22s,background .22s",...extra};}
function btn(t,bg,extra={}){return{background:bg,color:bg==="#fff"||bg===PAPER?"#1C3532":"#fff",border:"none",borderRadius:10,padding:"8px 18px",fontSize:13,fontWeight:800,cursor:"pointer",fontFamily:t.fontHead,transition:"opacity .18s,transform .18s",...extra};}
