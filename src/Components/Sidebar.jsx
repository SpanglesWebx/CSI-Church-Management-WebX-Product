import React, { useState, useEffect, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { initFlowbite } from "flowbite";
import {
  MdDashboard, MdSpaceDashboard, MdCardMembership, MdLogout,
  MdOutlineEmojiEvents,
} from "react-icons/md";
import { FaUser, FaPeopleRoof, FaRupeeSign, FaSackDollar } from "react-icons/fa6";
import { GiCash, GiMicrophone, GiPrayer, GiTakeMyMoney, GiTombstone } from "react-icons/gi";
import { HiOutlineDocumentReport } from "react-icons/hi";
import { RiAuctionFill, RiSchoolFill } from "react-icons/ri";
import { IoIosMan } from "react-icons/io";
import { IoWomanSharp } from "react-icons/io5";
import { SiAmazonpay } from "react-icons/si";
import { FaBook, FaUserFriends } from "react-icons/fa";
import { FaSchool, FaChildReaching } from "react-icons/fa6";
import { GrUserSettings } from "react-icons/gr";
import { RoleContext } from "./RoleContext";
import { BiSolidBuildingHouse } from "react-icons/bi";
import { TbGrave2, TbReportMoney } from "react-icons/tb";
import { PiStudentBold } from "react-icons/pi"; 
import { IoDocumentAttachSharp } from "react-icons/io5";

const menuConfig = [
  
  { label: "Member Dashboard", icon: MdSpaceDashboard, path: "/admin/dashmember", roles: ["member"] },
  { label: "Details", icon: FaUser, path: "/admin/detailsofmembers", roles: ["member"] },
  // { label: "Member Payments", icon: SiAmazonpay, path: "/admin/paymentmember", roles: ["member"] },
  { label: "Dashboard", icon: MdSpaceDashboard, path: "/admin/treasurerdash", roles: ["treasurer"] },
  { label: "Dashboard", icon: MdSpaceDashboard, path: "/admin/accountantdash", roles: ["accountant"] },
  { label: "Dashboard", icon: MdSpaceDashboard, path: "/admin/secretarydash", roles: ["secretary"] },
  { label: "Dashboard", icon: MdSpaceDashboard, path: "/admin/churchofficeworkerdash", roles: ["churchofficeworker"] },
  // { label: "Dashboard", icon: MdSpaceDashboard, path: "/admin/sundaysclaccdash", roles: ["sundaysclaccountant"] },



  { label: "Dashboard", icon: MdDashboard, path: "/admin/dashboard", roles: ["admin", "pastorprimary", "pastorsecondary"] },
  { label: "Family List", icon: FaPeopleRoof, path: "/admin/family/list", roles: ["admin", "pastorprimary", "pastorsecondary", "dcmember", "churchofficeworker", "treasurer", "accountant", "secretary"] }, //add only for church office worker
  { label: "Member List", icon: FaUser, path: "/admin/member/list", roles: ["admin", "pastorprimary", "pastorsecondary", "dcmember", "churchofficeworker", "treasurer", "accountant", "secretary"] },
  { label: "Pastor", icon: GiPrayer, path: "/admin/pastor/list", roles: ["admin", "secretary"] },
  { label: "Pastor Dashboard", icon: MdSpaceDashboard, path:"/admin/pastordashboard", roles: ["admin", "pastorprimary"]},
  { label: "Service Activities", icon: MdSpaceDashboard, path:"/admin/pastorserviceactivities", roles: ["admin", "pastorprimary"]},

  // {
  //   label: "Choir",
  //   icon: GiMicrophone,
  //   roles: ['choiraccountant', 'choirsecretary', 'pastorprimary', 'admin'],
  //   children: [
  //     { label: "Choir List", path: "/admin/choirlist" },
  //     { label: "Master", path: "/admin/choirmaster" },
  //     { label: "Event", path: "/admin/choirevent" },
  //     { label: "Notifications", path: "/admin/choirnotification" },
  //     { label: "Expense", path: "/admin/choirexpense" },
  //   ],
  // },
  {
  label: "Choir",
  icon: GiMicrophone,
  roles: ['choiraccountant', 'choirsecretary', 'pastorprimary', 'admin'],
  children: [
    { label: "Choir List", path: "/admin/choirlist", roles: ['choiraccountant', 'choirsecretary', 'pastorprimary', 'admin'] },
    { label: "Master", path: "/admin/choirmaster", roles: ['choiraccountant', 'choirsecretary', 'pastorprimary', 'admin'] },
    { label: "Event", path: "/admin/choirevent", roles: ['choiraccountant', 'choirsecretary', 'pastorprimary', 'admin'] },
    { label: "Notifications", path: "/admin/choirnotification", roles: ['choiraccountant', 'choirsecretary', 'pastorprimary', 'admin'] },
    { label: "Add Expense", path: "/admin/choiraddexpense", roles: ["choiraccountant"] },
    { label: "Paid Expense", path: "/admin/choirpaidexpense", roles: ["choiraccountant"] },
    { label: "Choir Expense", path: "/admin/choirexpense", roles: ["choirsecretary"] },
    { label: "Approved Expense", path: "/admin/choirapprovedexpense", roles: ["choirsecretary"] },
  ],
},
  {
    label: "Church Minutes",
    icon: FaBook,
    roles: ['accountant', 'secretary', 'pastorprimary', 'treasurer', 'dcmember'],
    children: [
      { label: "Minutes", path: "/admin/minutes" },
      { label: "Agenda", path: "/admin/agenda" },
    ],
  },
  {
    label: "Offerings",
    icon: GiCash,
    roles: ["admin", "churchofficeworker", "treasurer", "accountant", "secretary"],
    children: [
      { label: "Common Offerings", path: "/admin/offerings/type" },
      { label: "Bag Offerings", path: "/admin/offerings/bagtype" },
      { label: "Sunday Auction", path: "/admin/offerings/auction" },
    ],
  }, 
  // {
  //   label: "Sunday School",
  //   icon: FaSchool,
  //   roles: ["admin", "secretary", "sundaysclscretary", "sundaysclaccountant", "accountant"],
  //   children: [
  //     { label: "Dashboard", path: "/admin/dashsundayschool" },
  //     { label: "Class Management", path: "/admin/class" },
  //     { label: "Teacher", path: "/admin/teacher" },
  //     { label: "Student", path: "/admin/student" },
  //     { label: "Event", path: "/admin/event" },
  //     { label: "Auction", path: "/admin/studentauction" },
  //     { label: "Auction Report", path: "/admin/studentauctionreport" },
  //     { label: "Offerings & Attendance", path: "/admin/sundayofferings" },
  //   ],
  // },
  // {
  //   label: "Endeavour",
  //   icon: RiSchoolFill,
  //   roles: ["admin", "secretary", "endeavoursclscretary", "endeavourclaccountant", "accountant", ],
  //   children: [
  //     { label: "Dashboard", path: "/admin/dashendschool" },
  //     { label: "Class Management", path: "/admin/classend" },
  //     { label: "Teacher", path: "/admin/teacherend" },
  //     { label: "Student", path: "/admin/studentend" },
  //     { label: "Event", path: "/admin/eventend" },
  //     { label: "Auction", path: "/admin/studentauctionend" },
  //     { label: "Auction Report", path: "/admin/endeavouraucreport" },
  //     { label: "Offerings & Attendance", path: "/admin/endofferings" },
  //   ],
  // },
  {
    label: "Endeavour",
    icon: RiSchoolFill,
    roles: ["admin", "secretary", "endeavoursclscretary", "endeavourclaccountant", "accountant"],
    children: [
      { label: "Dashboard", path: "/admin/dashendschool", roles: ["admin", "secretary", "endeavoursclscretary", "endeavourclaccountant", "accountant"] },
      { label: "Class Management", path: "/admin/classend", roles: ["admin", "secretary", "endeavoursclscretary", "endeavourclaccountant", "accountant"] },
      { label: "Teacher", path: "/admin/teacherend", roles: ["admin", "secretary", "endeavoursclscretary", "endeavourclaccountant", "accountant"] },
      { label: "Student", path: "/admin/studentend", roles: ["admin", "secretary", "endeavoursclscretary", "endeavourclaccountant", "accountant"] },
      { label: "Event", path: "/admin/eventend", roles: ["admin", "secretary", "endeavoursclscretary", "endeavourclaccountant", "accountant"] },
      { label: "Exam", path: "/admin/endeavourexam", roles: ["admin", "secretary", "endeavoursclscretary", "endeavourclaccountant", "accountant"] },
      { label: "Auction", path: "/admin/studentauctionend", roles: ["admin", "secretary", "endeavoursclscretary", "endeavourclaccountant", "accountant"] },
      { label: "Auction Report", path: "/admin/endeavouraucreport", roles: ["admin", "secretary", "endeavoursclscretary", "endeavourclaccountant", "accountant"] },
      { label: "Offerings & Attendance", path: "/admin/endofferings", roles: ["admin", "secretary", "endeavoursclscretary", "endeavourclaccountant", "accountant"] },
      {
        label: "Add Expense",
        path: "/admin/endeavouraddexpense",
        roles: ["endeavourclaccountant"],
      },
      {
        label: "Paid Expense",
        path: "/admin/endeavourpaidexpense",
        roles: ["endeavourclaccountant"],
      },
      {
        label: "School Expense",
        path: "/admin/endeavourexpense",
        roles: ["endeavoursclscretary"],
      },
      {
        label: "Approved Expense",
        path: "/admin/endeavourapprovedexpense",
        roles: ["endeavoursclscretary"],
      },
    ],
  },
  {
    label: "Sunday School",
    icon: FaSchool,
  roles: ["admin", "secretary", "sundaysclscretary", "sundaysclaccountant", "accountant"],
  children: [
    { 
      label: "Dashboard", 
      path: "/admin/dashsundayschool", 
      roles: ["admin", "secretary", "sundaysclscretary", "sundaysclaccountant", "accountant"],
    },
    { 
      label: "Class Management", 
      path: "/admin/class", 
      roles: ["admin", "secretary", "sundaysclscretary", "sundaysclaccountant", "accountant"],
    },
    { 
      label: "Teacher", 
      path: "/admin/teacher", 
      roles: ["admin", "secretary", "sundaysclscretary", "sundaysclaccountant", "accountant"],
    },
    { 
      label: "Student", 
      path: "/admin/student", 
      roles: ["admin", "secretary", "sundaysclscretary", "sundaysclaccountant", "accountant"],
    },
    { 
      label: "Event", 
      path: "/admin/event", 
      roles: ["admin", "secretary", "sundaysclscretary", "sundaysclaccountant", "accountant"],
    },
    { 
      label: "Exam", 
      path: "/admin/exam", 
      roles: ["admin", "secretary", "sundaysclscretary",],
    },
    { 
      label: "Auction", 
      path: "/admin/studentauction", 
      roles: ["admin", "secretary", "sundaysclscretary", "sundaysclaccountant", "accountant"],
    },
    { 
      label: "Auction Report", 
      path: "/admin/studentauctionreport", 
      roles: ["admin", "secretary", "sundaysclscretary", "sundaysclaccountant", "accountant"],
    },
    { 
      label: "Offerings & Attendance", 
      path: "/admin/sundayofferings", 
      roles: ["admin", "secretary", "sundaysclscretary", "sundaysclaccountant", "accountant"],
    },
    { 
      label: "Add Expense", 
      path: "/admin/sundayscladdexpense", 
      roles: ["sundaysclaccountant"],
    },
    { 
      label: "Paid Expense", 
      path: "/admin/sundaysclpaidexpense", 
      roles: ["sundaysclaccountant"],
    },
    { 
      label: "School Expense", 
      path: "/admin/sundaysclexpense", 
      roles: ["sundaysclscretary"],
    },
    { 
      label: "Approved Expense", 
      path: "/admin/sundaysclapprovedexpense", 
      roles: ["sundaysclscretary"],
    },
    
  ],
},
  { label: "Endeavour Dashboard", icon: MdSpaceDashboard, path:"/admin/endeavourteacherdashboard", roles: ["endeavourteacher"]},
  { label: "Students", icon: PiStudentBold, path:"/admin/endeavourstudents", roles: ["endeavourteacher"]},
  { label: "Event", icon: MdOutlineEmojiEvents, path:"/admin/endeavourevent", roles: ["endeavourteacher"]},
  { label: "Exam", icon: IoDocumentAttachSharp, path:"/admin/endeavourteacherexam", roles: ["endeavourteacher"]},
  { label: "Auction Report", icon: TbReportMoney, path:"/admin/auctionreportendeavour", roles: ["endeavourteacher"]},
  { label: "Offerings and Attendance", icon: FaSackDollar, path:"/admin/endeavourofferingsandattendance", roles: ["endeavourteacher"]},



  { label: "Sunday School Dashboard", icon: MdSpaceDashboard, path:"/admin/sundayschoolteacherdashboard", roles: ["sundaysclteacher"]},
  { label: "Students", icon: PiStudentBold, path:"/admin/sundayschoolstudents", roles: ["sundaysclteacher"]},
  { label: "Event", icon: MdOutlineEmojiEvents, path:"/admin/sundayschoolevent", roles: ["sundaysclteacher"]},
  { label: "Exam", icon: IoDocumentAttachSharp, path:"/admin/sundayschoolexam", roles: ["sundaysclteacher"]},
  { label: "Auction Report", icon: TbReportMoney, path:"/admin/sundayschoolreportforauction", roles: ["sundaysclteacher"]},
  { label: "Offerings and Attendance", icon: FaSackDollar, path:"/admin/sundayschoolofferingsandattendance", roles: ["sundaysclteacher"]},
  // {
  //   label: "Youth",
  //   icon: FaChildReaching,
  //   roles: ["admin", "secretary", "youthsecretary", "youthaccountant", "accountant"],
  //   children: [
  //     { label: "Youth Members", path: "/admin/youthlist" },
  //     { label: "Youth Auction", path: "/admin/youthauction" },
  //     { label: "Auction Report", path: "/admin/youthauctionreport" },
  //   ], 
  // },

  {
  label: "Youth",
  icon: FaChildReaching,
  roles: ["admin", "secretary", "youthsecretary", "youthaccountant", "accountant"],
  children: [
    { 
      label: "Youth Members", 
      path: "/admin/youthlist",
      roles: ["admin", "secretary", "youthsecretary", "youthaccountant", "accountant"] 
    },
    { 
      label: "Youth Auction", 
      path: "/admin/youthauction",
      roles: ["admin", "secretary", "youthsecretary", "youthaccountant", "accountant"] 
    },
    { 
      label: "Auction Report", 
      path: "/admin/youthauctionreport",
      roles: ["admin", "secretary", "youthsecretary", "youthaccountant", "accountant"] 
    },
    { label: "Add Expense", path: "/admin/youthaddexpense", roles: ["youthaccountant"] },
    { label: "Paid Expense", path: "/admin/youthpaidexpense", roles: ["youthaccountant"] },
    { label: "Youth Expense", path: "/admin/youthexpense", roles: ["youthsecretary"] },
    { label: "Approved Expense", path: "/admin/youthapprovedexpense", roles: ["youthsecretary"] },
  ],
},
  // {
  //   label: "Men's Fellowship",
  //   icon: IoIosMan,
  //   roles: ["admin", "secretary", "mensecretary", "menaccountant"],
  //   children: [
  //     { label: "Members", path: "/admin/menfellowmembers" },
  //     { label: "Event", path: "/admin/menfellowevent" },
  //     { label: "Activities", path: "/admin/menactivites" }, 
  //     { label: "Men Auction", path: "/admin/menauction" },
  //     { label: "Auction Report", path: "/admin/menauctionreport" },
  //   ],
  // },
  {
  label: "Men's Fellowship",
  icon: IoIosMan,
  roles: ["admin", "secretary", "mensecretary", "menaccountant"],
  children: [
    { label: "Members", path: "/admin/menfellowmembers", roles: ["admin", "secretary", "mensecretary", "menaccountant"] },
    { label: "Event", path: "/admin/menfellowevent", roles: ["admin", "secretary", "mensecretary", "menaccountant"] },
    { label: "Activities", path: "/admin/menactivites", roles: ["admin", "secretary", "mensecretary", "menaccountant"] }, 
    { label: "Men Auction", path: "/admin/menauction", roles: ["admin", "secretary", "mensecretary", "menaccountant"] },
    { label: "Auction Report", path: "/admin/menauctionreport", roles: ["admin", "secretary", "mensecretary", "menaccountant"] },

    { label: "Add Expense", path: "/admin/menaddexpense", roles: ["menaccountant"] },
    { label: "Paid Expense", path: "/admin/menpaidexpense", roles: ["menaccountant"] },
    { label: "Men Expense", path: "/admin/menexpense", roles: ["mensecretary"] },
    { label: "Approved Expense", path: "/admin/menapprovedexpense", roles: ["mensecretary"] },
  ],
},

  // {
  //   label: "Women's Fellowship",
  //   icon: IoWomanSharp,
  //   roles: ["admin", "secretary", "womensecretary", "womenaccountant"],
  //   children: [
  //     { label: "Fellowship Members", path: "/admin/womenfellowmembers" },
  //     { label: "Women's Event", path: "/admin/womenfellowevent" },
  //     { label: "Activities", path: "/admin/womenactivities" },
  //     { label: "Women Auction", path: "/admin/womenauction" },
  //     { label: "Auction Report", path: "/admin/womenactionreport" },
  //   ],
  // },

  {
  label: "Women's Fellowship",
  icon: IoWomanSharp,
  roles: ["admin", "secretary", "womensecretary", "womenaccountant"], // parent roles
  children: [
    { 
      label: "Fellowship Members", 
      path: "/admin/womenfellowmembers", 
  roles: ["admin", "secretary", "womensecretary", "womenaccountant"], // parent roles

    },
    { 
      label: "Women's Event", 
  roles: ["admin", "secretary", "womensecretary", "womenaccountant"], // parent roles
      path: "/admin/womenfellowevent", 
    },
    { 
      label: "Activities", 
      path: "/admin/womenactivities", 
  roles: ["admin", "secretary", "womensecretary", "womenaccountant"], // parent roles

    },
    { 
      label: "Women Auction", 
      path: "/admin/womenauction", 
  roles: ["admin", "secretary", "womensecretary", "womenaccountant"], // parent roles

    },
    { 
      label: "Auction Report", 
      path: "/admin/womenactionreport", 
  roles: ["admin", "secretary", "womensecretary", "womenaccountant"], // parent roles

    },
    { label: "Add Expense", path: "/admin/womenaddexpense", roles: ["womenaccountant"] },
    { label: "Paid Expense", path: "/admin/womenpaidexpense", roles: ["womenaccountant"] },
    { label: "Women Expense", path: "/admin/womenexpense", roles: ["womensecretary"] },
    { label: "Approved Expense", path: "/admin/womenapprovedexpense", roles: ["womensecretary"] },
  ],
},

  // {
  //   label: "Couple",
  //   icon: FaUserFriends,
  //   roles: ["admin", "secretary", "couplesecretary", "coupleaccountant"],
  //   children: [{ label: "Couple Members", path: "/admin/couplelist" }],
  // },
  {
    label: "Couple",
    icon: FaUserFriends,
    roles: ["admin", "secretary", "couplesecretary", "coupleaccountant"], // only these roles can see this item
    children: [
      { 
        label: "Couple Members", 
        path: "/admin/couplelist",
        roles: ["admin", "secretary", "couplesecretary"] // optional: specific roles for this child
      },

      { label: "Add Expense", path: "/admin/coupleaddexpense", roles: ["coupleaccountant"] },
      { label: "Paid Expense", path: "/admin/couplepaidexpense", roles: ["coupleaccountant"] },
      { label: "Couple Expense", path: "/admin/coupleexpense", roles: ["couplesecretary"] },
      { label: "Approved Expense", path: "/admin/coupleapprovedexpense", roles: ["couplesecretary"] },

    ],
  },
  {
    label: "Harvest Auction",
    icon: RiAuctionFill, 
    roles: ["admin", "secretary", "accountant"],
    children: [
      { label: "Harvest Item", path: "/admin/addharvestitem" },
      { label: "Harvest Auction", path: "/admin/addharvestauction" },
      { label: "Harvest Auction Report", path: "/admin/harvestaucreport" },
    ],
  },
  { label: "Subscribers", icon: MdCardMembership, path: "/admin/subscribers", roles: ["admin","secretary", "accountant", "churchofficeworker"] },




  // { 
  //   label: "Expense",
  //   icon: GiTakeMyMoney, 
  //   roles: ["admin", "secretary", "accountant", "treasurer"],
  //   children: [
  //     { label: "Regular Expense", path: "/admin/regularexpense" },
  //     { label: "Add Expense", path: "/admin/addexpense" },
  //     { label: "Church Expense", path: "/admin/churchexpense" },
  //   ],
  // },
  {
  label: "Expense",
  icon: GiTakeMyMoney,
  roles: ["admin", "secretary", "accountant", "treasurer"], // parent visible to all these
  children: [
    { 
      label: "Regular Expense", 
      path: "/admin/regularexpense",
      roles: ["admin", "secretary", "accountant", "treasurer"] // visible to all
    },
    { 
      label: "Add Expense", 
      path: "/admin/addexpense",
      roles: ["admin", "secretary", "accountant"] // visible to all
    },
    {  
      label: "Church Expense", 
      path: "/admin/churchexpense",
      roles: ["treasurer"] // 👈 only treasurer can see
    },
    { 
      label: "Approved Expense", 
      path: "/admin/approvedexpense",
      roles: ["treasurer"] // 👈 only treasurer can see
    },
    { 
      label: "Paid Expense", 
      path: "/admin/paidexpense",
      roles: ["accountant"] 
    },
  ],
},
{
    label: "Marriage Hall",
    icon: BiSolidBuildingHouse, 
    roles: ["admin"],
    children: [
      { label: "Dashboard", path: "/admin/mrghalldash" },
      { label: "Marriage Halls", path: "/admin/mrghalllist" },
      { label: "Book Hall", path: "/admin/mrghallbookings" },
      { label: "Hall Asset", path: "/admin/mrghallasset" },
    ],
  },
  {
    label: "Cemetery",
    icon: TbGrave2,
    roles: ['admin','cemeterymanager'],
    children: [
      { label: "Add Plots", path: "/admin/addcemeteryplots" },
      { label: "Book Slots", path: "/admin/bookcemeteryslot" },
      { label: "Reserved Slots", path: "/admin/reservedcemeteryslot" },
    ],
  },




  
  { label: "Reports", icon: HiOutlineDocumentReport, path: "/admin/reports", roles: ["admin", "secretary", "accountant", "treasurer"] },
  { label: "Bills", icon: FaRupeeSign, path: "/admin/bills", roles: ["admin", "churchofficeworker"] },
  { label: "User Control", icon: GrUserSettings, path: "/admin/usercontrol", roles: ["admin", "secretary"] },
];

function Sidebar() {

  const navigate = useNavigate();
  const location = useLocation();
  const { activeRole } = useContext(RoleContext);
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (label) => {
    setOpenMenus((prev) => ({ ...prev, [label]: !prev[label] }));
  };

  const hasAccess = (item) => !item.roles || item.roles.includes(activeRole);
  const isChildActive = (item) =>
  item.children?.some((child) => location.pathname === child.path);

    const flatRoles = [
    "sundaysclscretary", "sundaysclaccountant", "sundaysclteacher",
    "endeavoursclscretary", "endeavourclaccountant", "endeavourteacher",
    "youthsecretary", "youthaccountant",
    "mensecretary", "menaccountant",
    "womensecretary", "womenaccountant",
    "couplesecretary", "coupleaccountant",
  ];

  

  return (
    <>
      {/* <aside className="w-[24rem] h-[90vh] transition-transform sm:translate-x-0">
        <div className="flex flex-col justify-between h-full overflow-y-auto py-7">
          <ul className="font-medium">
            {menuConfig.filter(hasAccess).map((item) => (
              <li key={item.label}>
                {item.children ? (
                  <div
                    className={`flex items-center px-10 py-3 cursor-pointer rounded-e-lg group ${isChildActive(item)
                        ? "bg-lavender--600 text-white"
                        : "text-gray-800 hover:bg-slate-100 hover:text-lavender--600"
                      }`}
                    onClick={() => toggleMenu(item.label)}
                  >
                    <item.icon className="w-[24px] h-[24px]" />
                    <span className="text-lg ms-3">{item.label}</span>
                    <svg
                      className={`w-4 h-4 ml-2 transition-transform ${openMenus[item.label] ? "rotate-180" : ""
                        }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={`flex items-center px-10 py-3 rounded-e-lg group ${
                      location.pathname.includes(item.path)
                        ? "bg-lavender--600 text-white"
                        : "text-gray-800 hover:bg-slate-100 hover:text-lavender--600"
                    }`}
                  >
                    <item.icon className="w-[24px] h-[24px]" />
                    <span className="text-lg ms-3">{item.label}</span>
                  </Link>
                )}

                {item.children && openMenus[item.label] && (
                  <div className="mt-2 space-y-2 ml-14">
                    {item.children.map((child) => {
                      const isActive = location.pathname === child.path;
                      return (
                        <Link
                          key={child.label}
                          to={child.path}
                          className={`flex items-center gap-2 px-6 py-2 rounded-lg ${isActive
                              ? "text-lavender--600"
                              : "text-gray-800 hover:bg-slate-100 hover:text-lavender--600"
                            }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${isActive ? "bg-lavender--600" : "bg-gray-500"
                              }`}
                          ></span>
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                )}


              </li>
            ))}
          </ul>
        </div>
      </aside> */}
      <aside className="w-[24rem] h-[90vh] transition-transform sm:translate-x-0">
      <div className="flex flex-col justify-between h-full overflow-y-auto py-7">
        <ul className="font-medium">
          {menuConfig.filter(hasAccess).map((item) => {
            // Case 1: flat role, and this item has children
            if (flatRoles.includes(activeRole) && item.children) {
              return item.children.filter((child) => !child.roles || child.roles.includes(activeRole)).map((child) => { //added role filter
                // const isActive = location.pathname === child.path;
                const isActive =
                    location.pathname === child.path ||
                    location.pathname.startsWith(child.path + "/");
                return (
                  <li key={child.label}>
                    <Link
                      to={child.path}
                      className={`flex items-center px-10 py-3 rounded-e-lg group ${
                        isActive
                          ? "bg-lavender--600 text-white"
                          : "text-gray-800 hover:bg-slate-100 hover:text-lavender--600"
                      }`}
                    >
                      <span className="text-lg ms-3">{child.label}</span>
                    </Link>
                  </li>
                );
              });
            }

            // Case 2: normal dropdown/flat item
            return (
              <li key={item.label}>
                {item.children ? (
                  <div
                    className={`flex items-center px-10 py-3 cursor-pointer rounded-e-lg group ${
                      isChildActive(item)
                        ? "bg-lavender--600 text-white"
                        : "text-gray-800 hover:bg-slate-100 hover:text-lavender--600"
                    }`}
                    onClick={() => toggleMenu(item.label)}
                  >
                    <item.icon className="w-[24px] h-[24px]" />
                    <span className="text-lg ms-3">{item.label}</span>
                    <svg
                      className={`w-4 h-4 ml-2 transition-transform ${
                        openMenus[item.label] ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={`flex items-center px-10 py-3 rounded-e-lg group ${
                      location.pathname.includes(item.path)
                        ? "bg-lavender--600 text-white"
                        : "text-gray-800 hover:bg-slate-100 hover:text-lavender--600"
                    }`}
                  >
                    <item.icon className="w-[24px] h-[24px]" />
                    <span className="text-lg ms-3">{item.label}</span>
                  </Link>
                )}

                {item.children && openMenus[item.label] && !flatRoles.includes(activeRole) && (
                  <div className="mt-2 space-y-2 ml-14">
                    {item.children.filter((child) => !child.roles || child.roles.includes(activeRole)).map((child) => {  //added role filter
                      // const isActive = location.pathname === child.path;
                      const isActive =
                      location.pathname === child.path ||
                      location.pathname.startsWith(child.path + "/");
                      return (
                        <Link
                          key={child.label}
                          to={child.path}
                          className={`flex items-center gap-2 px-6 py-2 rounded-lg ${
                            isActive
                              ? "text-lavender--600"
                              : "text-gray-800 hover:bg-slate-100 hover:text-lavender--600"
                          }`}
                        >
                          <span
                            className={`w-2 h-2 rounded-full ${
                              isActive ? "bg-lavender--600" : "bg-gray-500"
                            }`}
                          ></span>
                          {child.label}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </aside>

      
    </>
  );
}

export default Sidebar; 