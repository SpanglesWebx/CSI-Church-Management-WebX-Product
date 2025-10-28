/* eslint-disable no-unused-vars */
import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import PrivateRoute from "./PrivateRoute";
import Login from "./Pages/Login";
import Expense from "./Pages/Expense/Expense";
import ContainerMain from "./Pages/Container";

import FamilyContainer from "./Pages/Family List/Container";
import FamilyList from "./Pages/Family List/List";
import FamilyAddNew from "./Pages/Family List/AddNew";
import AddFamilyPreview from "./Pages/Family List/AddFamilyPreview";

import MemberContainer from "./Pages/Member List/Container";
import MemberList from "./Pages/Member List/List";
import MemberAddNew from "./Pages/Member List/AddNew";
import MemberPreview from "./Pages/Member List/Preview";
import MemberEdit from "./Pages/Member List/Edit";

import OfferingList from "./Pages/Offerings/OfferingList";
import MarriageOfferings from "./Pages/Offerings/MarriageOfferings";
import BagOfferType from "./Pages/Offerings/bagOfferType";
import BagOfferList from "./Pages/Offerings/bagOfferingList";

import PasterContainer from "./Pages/Paster/Container";
import PasterNavList from "./Pages/Paster/List";
import PasterPreview from "./Pages/Paster/Preview"; 
import PasterEdit from "./Pages/Paster/Edit";
import PasterNewFamily from "./Pages/Paster/NewFamily";
import FamilyTable from "./Pages/Paster/familyId list";


import OfferType from "./Pages/Offerings/OfferType";
import Dashboard from "./Pages/Dashboard/Dashboard";
import TreeContainer from "./Pages/Tree/TreeContainer";
import TreePreview from "./Pages/Tree/Preview";
import BirthdayReports from "./Components/Reports/BirthdayReports";
import MarriageReports from "./Components/Reports/Marriage";
import BaptismReports from "./Components/Reports/Baptism";
import CommunionReports from "./Components/Reports/Communion";
import InActiveReports from "./Components/Reports/Inactive";
import RejoiningReports from "./Components/Reports/Rejoining";
import RemindersReports from "./Components/Reports/Reminders";
import ReportsList from "./Pages/ReportsList/ReportsList";
import ReportsPage from "./Pages/ReportsList/ReportsPage";
import AddNewPastorFam from "./Pages/Paster/AddNewPastorFam";
import AddPastorFamily from "./Pages/Paster/Addpasterfamily";
import BillsPages from "./Pages/Bills/BillsPages";
import BillPreview from "./Pages/Bills/BillPreview";
import Auction from "./Components/Offerings/Auction/Auction";
import { DashSundayschool } from "./Pages/Sunday School/DashSundayschool";
import { ClassSunday } from "./Pages/Sunday School/ClassSunday";
import {SundaySclOfferings} from "./Pages/Sunday School/SundaySclOfferings"
import {Teacher} from "./Pages/Sunday School/Teacher"
import { Student } from "./Pages/Sunday School/Student";
import { Event } from "./Pages/Sunday School/Event";
import { Studentauction } from "./Pages/Sunday School/Studentauction";

import {Dashendschool} from "./Pages/Endevour/Dashendschool";
import {Classend } from "./Pages/Endevour/Classend"
import {Teacherend } from "./Pages/Endevour/Teacherend"
import {Studentend } from "./Pages/Endevour/Studentend"
import {Eventend } from "./Pages/Endevour/Eventend"
import {Studentauctionend } from "./Pages/Endevour/Studentauctionend"
import {EndSclOfferings } from "./Pages/Endevour/EndSclOfferings"
import { AuctionReport } from "./Components/Reports/AuctionReport";
import { StudentAucReport } from "./Pages/Sunday School/StudentAucReport";
import { EndeavourAucReport } from "./Pages/Endevour/EndeavourAucReport";
import { MenMembers } from "./Pages/Men Fellowship/MenMembers";
import { MenFellowEvent } from "./Pages/Men Fellowship/MenFellowEvent";
import { WomenMember } from "./Pages/Women Fellowship/WomenMember";
import { WomenFellowEvent } from "./Pages/Women Fellowship/WomenFellowEvent";
import { AddHarvestItem } from "./Pages/Harvest Auction/AddHarvestItem";
import { HarvestAuction } from "./Pages/Harvest Auction/HarvestAuction";
import { HarvestAucReport } from "./Pages/Harvest Auction/HarvestAucReport";
import { Subscribers } from "./Pages/Subscription/Subscribers";
import { AddSubscription } from "./Pages/Subscription/AddSubscription";
import { SubscriberDetails } from "./Pages/Subscription/SubscriberDetails";
import { YouthList } from "./Pages/Youth/YouthList";
import { CoupleList } from "./Pages/Couple/CoupleList";
import { Usercontrol } from "./Pages/User Controll/Usercontrol";
import { MemberDash } from "./Pages/Member Login/MemberDash";
import { MemberPayments } from "./Pages/Member Login/MemberPayments";
import { MemberDetails } from "./Pages/Member Login/MemberDetails";
import { MenActivities } from "./Pages/Men Fellowship/MenActivities";
import { WomenActivities } from "./Pages/Women Fellowship/WomenActivities";
import { PastorDashboard } from "./Pages/Pastor Login/PastorDashboard";
import { ServiceActivities } from "./Pages/Pastor Login/ServiceActivities";
import { TreasurerDash } from "./Components/RoleBasedDashes/TreasurerDash";
import { AccountantDash } from "./Components/RoleBasedDashes/AccountantDash";
import { SecretaryDash } from "./Components/RoleBasedDashes/SecretaryDash";
import { SundaySclAccDash } from "./Components/RoleBasedDashes/SundaySclAccDash";
import { ChurchOfficeWorkerDash } from "./Components/RoleBasedDashes/ChurchOfficeWorkerDash";
import { EndeavourTeachDash } from "./Pages/Endeavour Teacher Login/EndeavourTeachDash";
import { EndeavourStudents } from "./Pages/Endeavour Teacher Login/EndeavourStudents";
import { EndeavourEvent } from "./Pages/Endeavour Teacher Login/EndeavourEvent";
import { EndeavourAuction } from "./Pages/Endeavour Teacher Login/EndeavourAuction";
import { EndevaourAucReportforTeach } from "./Pages/Endeavour Teacher Login/EndevaourAucReportforTeach";
import { EndeavourOfferAttendance } from "./Pages/Endeavour Teacher Login/EndeavourOfferAttendance";
import { SundaySclTeachDash } from "./Pages/Sunday School Teacher Login/SundaySclTeachDash";
import { SundaySclStudents } from "./Pages/Sunday School Teacher Login/SundaySclStudents";
import { SundayEventSclTeach } from "./Pages/Sunday School Teacher Login/SundayEventSclTeach";
import { SundaySchoolAuctionTeach } from "./Pages/Sunday School Teacher Login/SundaySchoolAuctionTeach";
import { SundaySclAuctionReportforTeach } from "./Pages/Sunday School Teacher Login/SundaySclAuctionReportforTeach";
import { SundaySclTeachOfferAttendance } from "./Pages/Sunday School Teacher Login/SundaySclTeachOfferAttendance";
import { MenAuction } from "./Pages/Men Fellowship/MenAuction";
import { MenAuctionReport } from "./Pages/Men Fellowship/MenAuctionReport";
import { WomenAuction } from "./Pages/Women Fellowship/WomenAuction";
import { WomenAuctionReport } from "./Pages/Women Fellowship/WomenAuctionReport";
import { YouthAuction } from "./Pages/Youth/YouthAuction";
import { YouthAuctionReport } from "./Pages/Youth/YouthAuctionReport";
import { Minutes } from "./Pages/Church Minutes/Minutes";
import { Agenda } from "./Pages/Church Minutes/Agenda";
import { ChoirList } from "./Pages/Choir/ChoirList";
import { ChoirMaster } from "./Pages/Choir/ChoirMaster";
import { ChoirEvent } from "./Pages/Choir/ChoirEvent";
import { ChoirNotification } from "./Pages/Choir/ChoirNotification";
import { ChoirExpense } from "./Pages/Choir/ChoirExpense";
import { RegularExpense } from "./Pages/Expense/RegularExpense";
import { AddExpense } from "./Pages/Expense/AddExpense";
import { ChurchExpense } from "./Pages/Expense/ChurchExpense";
import { PaidExpense } from "./Pages/Expense/PaidExpense";
import { ApprovedExpense } from "./Pages/Expense/ApprovedExpense";
import { MrgHallDash } from "./Pages/Marriage Hall/MrgHallDash";
import { MarriageHallList } from "./Pages/Marriage Hall/MarriageHallList";
import { BookHall } from "./Pages/Marriage Hall/BookHall";
import { MrgHallAsset } from "./Pages/Marriage Hall/MrgHallAsset";
import { AddSundaySclExpense } from "./Pages/Sunday School/AddSundaySclExpense";
import { SundaySclApprovedExpense } from "./Pages/Sunday School/SundaySclApprovedExpense";
import { SundaySclPaidExpense } from "./Pages/Sunday School/SundaySclPaidExpense";
import { SundaySclExpense } from "./Pages/Sunday School/SundaySclExpense";
import { AddEndeavourExpense } from "./Pages/Endevour/AddEndeavourExpense";
import { EndeavourPaidExpense } from "./Pages/Endevour/EndeavourPaidExpense";
import { EndeavourApprovedExpense } from "./Pages/Endevour/EndeavourApprovedExpense";
import { EndeavourExpense } from "./Pages/Endevour/EndeavourExpense";
import { AddMenFellowExpense } from "./Pages/Men Fellowship/AddMenFellowExpense";
import { MenPaidExpense } from "./Pages/Men Fellowship/MenPaidExpense";
import { MenApprovedExpense } from "./Pages/Men Fellowship/MenApprovedExpense";
import { MenExpense } from "./Pages/Men Fellowship/MenExpense";
import { AddWomenFellowExpense } from "./Pages/Women Fellowship/AddWomenFellowExpense";
import { WomenPaidExpense } from "./Pages/Women Fellowship/WomenPaidExpense";
import { WomenApprovedExpense } from "./Pages/Women Fellowship/WomenApprovedExpense";
import { WomenExpense } from "./Pages/Women Fellowship/WomenExpense";
import { AddCoupleExpense } from "./Pages/Couple/AddCoupleExpense";
import { CouplePaidExpense } from "./Pages/Couple/CouplePaidExpense";
import { CoupleApprovedExpense } from "./Pages/Couple/CoupleApprovedExpense";
import { CoupleExpense } from "./Pages/Couple/CoupleExpense";
import { AddYouthExpense } from "./Pages/Youth/AddYouthExpense";
import { YouthPaidExpense } from "./Pages/Youth/YouthPaidExpense";
import { YouthApprovedExpense } from "./Pages/Youth/YouthApprovedExpense";
import { YouthExpense } from "./Pages/Youth/YouthExpense";
import { AddChoirExpense } from "./Pages/Choir/AddChoirExpense";
import { ChoirPaidExpense } from "./Pages/Choir/ChoirPaidExpense";
import { ChoirApprovedExpense } from "./Pages/Choir/ChoirApprovedExpense";
import { AddPlots } from "./Pages/Cemetery/AddPlots";
import { BookSlots } from "./Pages/Cemetery/BookSlots";
import { ReservedSlots } from "./Pages/Cemetery/ReservedSlots";
import { AddEndeavourEvent } from "./Pages/Endevour/AddEndeavourEvent";
import { EditEndeavourEvent } from "./Pages/Endevour/EditEndeavourEvent";
import { AddSundaySchoolEvent } from "./Pages/Sunday School/AddSundaySchoolEvent";
import { EditSundaySchoolEvent } from "./Pages/Sunday School/EditSundaySchoolEvent";
import { AddWomenEvent } from "./Pages/Women Fellowship/AddWomenEvent";
import { EditWomenEvent } from "./Pages/Women Fellowship/EditWomenEvent";
import { SundaySclExam } from "./Pages/Sunday School/SundaySclExam";
import { AddSundaySclExam } from "./Pages/Sunday School/AddSundaySclExam";
import { EditSundaySclExam } from "./Pages/Sunday School/EditSundaySclExam";
import { SundaySclExamTeach } from "./Pages/Sunday School Teacher Login/SundaySclExamTeach";
import { EndeavourSclExam } from "./Pages/Endevour/EndeavourSclExam";
import { AddEndeavourExam } from "./Pages/Endevour/AddEndeavourExam";
import { EditEndeavourExam } from "./Pages/Endevour/EditEndeavourExam";
import { EndeavourSclExamTeach } from "./Pages/Endeavour Teacher Login/EndeavourSclExamTeach";


export const URL = import.meta.env.VITE_BACKEND_API_URL; 

function App() {
  return ( 
    <React.Fragment>
      <BrowserRouter>
      <Routes>
        <Route path="*" element={<Navigate to={`/admin/dashboard`} />} />
        <Route path="/" element={<Login />} />

        <Route path="admin" element={<ContainerMain />}>

          {/* Member routes (restricted to 'member') */}
          {/* Role based Dashes Only */}
          <Route 
            path="dashmember" 
            element={<PrivateRoute allowedRoles={['member']}><MemberDash /></PrivateRoute>} 
          /> 
          <Route 
            path="treasurerdash" 
            element={<PrivateRoute allowedRoles={['treasurer']}><TreasurerDash /></PrivateRoute>} 
          />
          <Route 
            path="accountantdash" 
            element={<PrivateRoute allowedRoles={['accountant']}><AccountantDash /></PrivateRoute>} 
          />
          <Route 
            path="secretarydash" 
            element={<PrivateRoute allowedRoles={['secretary']}><SecretaryDash /></PrivateRoute>} 
          />
          <Route 
            path="sundaysclaccdash" 
            element={<PrivateRoute allowedRoles={['sundaysclaccountant']}><SundaySclAccDash /></PrivateRoute>} 
          />
          <Route 
            path="churchofficeworkerdash" 
            element={<PrivateRoute allowedRoles={['churchofficeworker']}><ChurchOfficeWorkerDash /></PrivateRoute>} 
          />
          


          <Route 
            path="detailsofmembers" 
            element={<PrivateRoute allowedRoles={['member']}><MemberDetails /></PrivateRoute>} 
          />
          <Route 
            path="paymentmember" 
            element={<PrivateRoute allowedRoles={['member']}><MemberPayments /></PrivateRoute>} 
          />
          <Route 
            path="dashboard" 
            element={<PrivateRoute allowedRoles={['admin', 'pastorprimary']}><Dashboard /></PrivateRoute>} 
          />
          <Route 
            path="reminders" 
            element={<PrivateRoute allowedRoles={['admin']}><RemindersReports /></PrivateRoute>} 
          />
          

          {/* Family routes */}
          <Route path="family" element={<PrivateRoute allowedRoles={['admin', 'pastorprimary', 'treasurer', 'accountant','secretary', 'churchofficeworker']}><FamilyContainer /></PrivateRoute>}>
            <Route path="list" element={<FamilyList />} />
            <Route path="add/new" element={<FamilyAddNew />} />
            <Route path=":id/preview" element={<AddFamilyPreview />} />
            <Route path=":family_id" element={<TreeContainer />}>
              <Route path="tree/preview" element={<TreePreview />} />
              <Route path="member/add/new" element={<MemberAddNew />} />
            </Route>
          </Route>

          {/* Member management */}
          <Route path="member" element={<PrivateRoute allowedRoles={['admin', 'pastorprimary', 'treasurer', 'accountant','secretary', 'churchofficeworker']}><MemberContainer /></PrivateRoute>}>
            <Route path="list?" element={<MemberList />} />
            <Route path=":id/edit" element={<MemberEdit />} />
            <Route path=":id/preview" element={<MemberPreview />} />
          </Route>

          {/* Pastor routes */}
          <Route path="pastor" element={<PrivateRoute allowedRoles={['admin','secretary']}><PasterContainer /></PrivateRoute>}>
            <Route path="add/new" element={<AddNewPastorFam />} />
            <Route path="list?" element={<PasterNavList />} />
            <Route path="pastorfamily/:familyId" element={<FamilyTable />} />
            <Route path="family/add/:familyId" element={<AddPastorFamily />} />
            <Route path=":id/edit" element={<PasterEdit />} />
            <Route path=":id/preview" element={<PasterPreview />} />
          </Route>

          <Route 
            path="pastordashboard"  
            element={<PrivateRoute allowedRoles={['admin', 'pastorprimary']}><PastorDashboard /></PrivateRoute>} 
          />
          <Route 
            path="pastorserviceactivities" 
            element={<PrivateRoute allowedRoles={['admin', 'pastorprimary']}><ServiceActivities /></PrivateRoute>} 
          />

          {/* Expense, offerings, auction */}
          <Route path="regularexpense" element={<PrivateRoute allowedRoles={['admin', 'treasurer', 'accountant']}><RegularExpense /></PrivateRoute>} />
          <Route path="addexpense" element={<PrivateRoute allowedRoles={['admin', 'treasurer', 'accountant']}><AddExpense /></PrivateRoute>} />
          <Route path="churchexpense" element={<PrivateRoute allowedRoles={['treasurer']}><ChurchExpense /></PrivateRoute>} />
          <Route path="paidexpense" element={<PrivateRoute allowedRoles={['accountant']}><PaidExpense /></PrivateRoute>} />
          <Route path="approvedexpense" element={<PrivateRoute allowedRoles={['treasurer']}><ApprovedExpense /></PrivateRoute>} />


          <Route path="mrghalldash" element={<PrivateRoute allowedRoles={['admin']}><MrgHallDash /></PrivateRoute>} />
          <Route path="mrghalllist" element={<PrivateRoute allowedRoles={['admin']}><MarriageHallList /></PrivateRoute>} />
          <Route path="mrghallbookings" element={<PrivateRoute allowedRoles={['admin']}><BookHall /></PrivateRoute>} />
          <Route path="mrghallasset" element={<PrivateRoute allowedRoles={['admin']}><MrgHallAsset /></PrivateRoute>} />





          <Route path="offerings" element={<PrivateRoute allowedRoles={['admin', 'treasurer', 'accountant','secretary', 'churchofficeworker']}><FamilyContainer /></PrivateRoute>}>
            <Route path="type" element={<OfferType />} />
            <Route path="Common/list/:category" element={<OfferingList />} />
            <Route path="list/MarriageOfferings" element={<MarriageOfferings />} />
            <Route path="bagtype" element={<BagOfferType />} />
            <Route path="BagOffer/list/:category" element={<BagOfferList />} />
            <Route path="auction" element={<Auction />} />
          </Route>
 
          {/* Sunday school, End school, reports */}
          <Route path="dashsundayschool" element={<PrivateRoute allowedRoles={['admin',"sundaysclscretary", 'accountant', 'secretary', 'sundaysclaccountant']}><DashSundayschool /></PrivateRoute>} />
          <Route path="class" element={<PrivateRoute allowedRoles={['admin',"sundaysclscretary", 'accountant', 'secretary', 'sundaysclaccountant']}><ClassSunday /></PrivateRoute>} />
          <Route path="teacher" element={<PrivateRoute allowedRoles={['admin',"sundaysclscretary", 'accountant', 'secretary', 'sundaysclaccountant']}><Teacher /></PrivateRoute>} />
          <Route path="student" element={<PrivateRoute allowedRoles={['admin',"sundaysclscretary", 'accountant', 'secretary', 'sundaysclaccountant']}><Student /></PrivateRoute>} />
          <Route path="event" element={<PrivateRoute allowedRoles={['admin',"sundaysclscretary", 'accountant', 'secretary', 'sundaysclaccountant']}><Event /></PrivateRoute>} />
          <Route path="event/addsundayschoolevent" element={<PrivateRoute allowedRoles={['admin',"sundaysclscretary", 'accountant', 'secretary', 'sundaysclaccountant']}><AddSundaySchoolEvent /></PrivateRoute>} />
          <Route path="event/editevent/:id" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'endeavoursclscretary', 'endeavourclaccountant' ]}><EditSundaySchoolEvent /></PrivateRoute>} />
          <Route path="exam" element={<PrivateRoute allowedRoles={['admin',"sundaysclscretary"]}><SundaySclExam /></PrivateRoute>} />
          <Route path="exam/addsundayschoolexam" element={<PrivateRoute allowedRoles={['admin',"sundaysclscretary"]}><AddSundaySclExam /></PrivateRoute>} />
          <Route path="exam/editsundaysclexam/:id" element={<PrivateRoute allowedRoles={['admin',"sundaysclscretary"]}><EditSundaySclExam /></PrivateRoute>} />
          <Route path="studentauction" element={<PrivateRoute allowedRoles={['admin',"sundaysclscretary", 'accountant', 'secretary', 'sundaysclaccountant']}><Studentauction /></PrivateRoute>} />
          <Route path="studentauctionreport" element={<PrivateRoute allowedRoles={['admin',"sundaysclscretary", 'accountant', 'secretary', 'sundaysclaccountant']}><StudentAucReport /></PrivateRoute>} />
          <Route path="sundayofferings" element={<PrivateRoute allowedRoles={['admin',"sundaysclscretary", 'accountant', 'secretary', 'sundaysclaccountant']}><SundaySclOfferings /></PrivateRoute>} />
          <Route path="sundayscladdexpense" element={<PrivateRoute allowedRoles={['admin', 'sundaysclaccountant']}><AddSundaySclExpense /></PrivateRoute>} />
          <Route path="sundaysclpaidexpense" element={<PrivateRoute allowedRoles={['admin', 'sundaysclaccountant']}><SundaySclPaidExpense/></PrivateRoute>} />
          <Route path="sundaysclapprovedexpense" element={<PrivateRoute allowedRoles={['admin',"sundaysclscretary"]}><SundaySclApprovedExpense /></PrivateRoute>} />
          <Route path="sundaysclexpense" element={<PrivateRoute allowedRoles={['admin', 'sundaysclscretary']}><SundaySclExpense/></PrivateRoute>} />

          {/* Sunday School Teacher Login  */}
          <Route path="sundayschoolteacherdashboard" element={<PrivateRoute allowedRoles={['sundaysclteacher']}><SundaySclTeachDash /></PrivateRoute>} />
          <Route path="sundayschoolstudents" element={<PrivateRoute allowedRoles={['sundaysclteacher']}><SundaySclStudents /></PrivateRoute>} />
          <Route path="sundayschoolevent" element={<PrivateRoute allowedRoles={['sundaysclteacher']}><SundayEventSclTeach /></PrivateRoute>} />
          <Route path="sundayschoolexam" element={<PrivateRoute allowedRoles={['sundaysclteacher']}><SundaySclExamTeach /></PrivateRoute>} />
          <Route path="sundayschoolauction" element={<PrivateRoute allowedRoles={['sundaysclteacher']}><SundaySchoolAuctionTeach /></PrivateRoute>} />
          <Route path="sundayschoolreportforauction" element={<PrivateRoute allowedRoles={['sundaysclteacher']}><SundaySclAuctionReportforTeach /></PrivateRoute>} />
          <Route path="sundayschoolofferingsandattendance" element={<PrivateRoute allowedRoles={['sundaysclteacher']}><SundaySclTeachOfferAttendance /></PrivateRoute>} />

          {/* End school */}
          <Route path="dashendschool" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'endeavoursclscretary', 'endeavourclaccountant' ]}><Dashendschool /></PrivateRoute>} />
          <Route path="classend" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'endeavoursclscretary', 'endeavourclaccountant' ]}><Classend /></PrivateRoute>} />
          <Route path="teacherend" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'endeavoursclscretary', 'endeavourclaccountant' ]}><Teacherend /></PrivateRoute>} />
          <Route path="studentend" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'endeavoursclscretary', 'endeavourclaccountant' ]}><Studentend /></PrivateRoute>} />
          <Route path="eventend" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'endeavoursclscretary', 'endeavourclaccountant' ]}><Eventend /></PrivateRoute>} />
          <Route path="eventend/addendeavourevent" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'endeavoursclscretary', 'endeavourclaccountant' ]}><AddEndeavourEvent /></PrivateRoute>} />
          <Route path="eventend/edit/:id" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'endeavoursclscretary', 'endeavourclaccountant' ]}><EditEndeavourEvent /></PrivateRoute>} />
          <Route path="endeavourexam" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'endeavoursclscretary', 'endeavourclaccountant' ]}><EndeavourSclExam /></PrivateRoute>} />
          <Route path="endeavourexam/addendeavourexam" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'endeavoursclscretary', 'endeavourclaccountant' ]}><AddEndeavourExam /></PrivateRoute>} />
          <Route path="endeavourexam/editendeavourexam/:id" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'endeavoursclscretary', 'endeavourclaccountant' ]}><EditEndeavourExam /></PrivateRoute>} />
          <Route path="studentauctionend" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'endeavoursclscretary', 'endeavourclaccountant' ]}><Studentauctionend /></PrivateRoute>} />
          <Route path="endeavouraucreport" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'endeavoursclscretary', 'endeavourclaccountant' ]}><EndeavourAucReport /></PrivateRoute>} />
          <Route path="endofferings" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'endeavoursclscretary', 'endeavourclaccountant' ]}><EndSclOfferings /></PrivateRoute>} />
          <Route path="endeavouraddexpense" element={<PrivateRoute allowedRoles={['admin', 'endeavourclaccountant']}><AddEndeavourExpense /></PrivateRoute>} />
          <Route path="endeavourpaidexpense" element={<PrivateRoute allowedRoles={['admin', 'endeavourclaccountant']}><EndeavourPaidExpense/></PrivateRoute>} />
          <Route path="endeavourapprovedexpense" element={<PrivateRoute allowedRoles={['admin',"endeavoursclscretary"]}><EndeavourApprovedExpense /></PrivateRoute>} />
          <Route path="endeavourexpense" element={<PrivateRoute allowedRoles={['admin', 'endeavoursclscretary']}><EndeavourExpense/></PrivateRoute>} />


          {/* Endeavour Teacher */}
          <Route path="endeavourteacherdashboard" element={<PrivateRoute allowedRoles={['endeavourteacher']}><EndeavourTeachDash /></PrivateRoute>} />
          <Route path="endeavourstudents" element={<PrivateRoute allowedRoles={['endeavourteacher']}><EndeavourStudents /></PrivateRoute>} />
          <Route path="endeavourevent" element={<PrivateRoute allowedRoles={['endeavourteacher']}><EndeavourEvent /></PrivateRoute>} />
          <Route path="endeavourteacherexam" element={<PrivateRoute allowedRoles={['endeavourteacher']}><EndeavourSclExamTeach /></PrivateRoute>} />
          <Route path="endeavourauction" element={<PrivateRoute allowedRoles={['endeavourteacher']}><EndeavourAuction /></PrivateRoute>} />
          <Route path="auctionreportendeavour" element={<PrivateRoute allowedRoles={['endeavourteacher']}><EndevaourAucReportforTeach/></PrivateRoute>} />
          <Route path="endeavourofferingsandattendance" element={<PrivateRoute allowedRoles={['endeavourteacher']}><EndeavourOfferAttendance /></PrivateRoute>} />


 
          {/* Reports */}
          <Route path="Reports" element={<PrivateRoute allowedRoles={['admin', 'treasurer', 'accountant', 'secretary']}><ReportsPage /></PrivateRoute>} />
          <Route path="birthday" element={<PrivateRoute allowedRoles={['admin', 'treasurer', 'accountant', 'secretary']}><BirthdayReports /></PrivateRoute>} />
          <Route path="marriage" element={<PrivateRoute allowedRoles={['admin', 'treasurer', 'accountant', 'secretary']}><MarriageReports /></PrivateRoute>} />
          <Route path="baptism" element={<PrivateRoute allowedRoles={['admin', 'treasurer', 'accountant', 'secretary']}><BaptismReports /></PrivateRoute>} />
          <Route path="communion" element={<PrivateRoute allowedRoles={['admin', 'treasurer', 'accountant', 'secretary']}><CommunionReports /></PrivateRoute>} />
          <Route path="inactive" element={<PrivateRoute allowedRoles={['admin', 'treasurer', 'accountant', 'secretary']}><InActiveReports /></PrivateRoute>} />
          <Route path="rejoining" element={<PrivateRoute allowedRoles={['admin', 'treasurer', 'accountant', 'secretary']}><RejoiningReports /></PrivateRoute>} />
          <Route path="auctionreport" element={<PrivateRoute allowedRoles={['admin', 'treasurer', 'accountant', 'secretary']}><AuctionReport /></PrivateRoute>} />



          <Route path="youthlist" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'youthsecretary', 'youthaccountant']}><YouthList /></PrivateRoute>} />
          <Route path="youthauction" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'youthsecretary', 'youthaccountant']}><YouthAuction/></PrivateRoute>} />
          <Route path="youthauctionreport" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'youthsecretary', 'youthaccountant']}><YouthAuctionReport/></PrivateRoute>} />

          <Route path="youthaddexpense" element={<PrivateRoute allowedRoles={['admin',"youthaccountant"]}><AddYouthExpense /></PrivateRoute>} />
          <Route path="youthpaidexpense" element={<PrivateRoute allowedRoles={['admin',"youthaccountant"]}><YouthPaidExpense /></PrivateRoute>} />
          <Route path="youthapprovedexpense" element={<PrivateRoute allowedRoles={['admin',"youthsecretary"]}><YouthApprovedExpense /></PrivateRoute>} />
          <Route path="youthexpense" element={<PrivateRoute allowedRoles={['admin',"youthsecretary"]}><YouthExpense /></PrivateRoute>} />

          {/* Fellowship, Harvest, Subscribers, Bills */} 
          <Route path="menfellowmembers" element={<PrivateRoute allowedRoles={['admin', 'secretary', "mensecretary", "menaccountant"]}><MenMembers /></PrivateRoute>} />
          <Route path="menfellowevent" element={<PrivateRoute allowedRoles={['admin', 'secretary', "mensecretary", "menaccountant"]}><MenFellowEvent /></PrivateRoute>} />
          <Route path="menactivites" element={<PrivateRoute allowedRoles={['admin', 'secretary', 'secretary', "mensecretary", "menaccountant"]}><MenActivities/></PrivateRoute>}/>
          <Route path="menauction" element={<PrivateRoute allowedRoles={['admin', 'secretary', "mensecretary", "menaccountant"]}><MenAuction /></PrivateRoute>} />
          <Route path="menauctionreport" element={<PrivateRoute allowedRoles={['admin', 'secretary', "mensecretary", "menaccountant"]}><MenAuctionReport /></PrivateRoute>} />

          <Route path="menaddexpense" element={<PrivateRoute allowedRoles={['admin',"menaccountant"]}><AddMenFellowExpense /></PrivateRoute>} />
          <Route path="menpaidexpense" element={<PrivateRoute allowedRoles={['admin',"menaccountant"]}><MenPaidExpense /></PrivateRoute>} />
          <Route path="menapprovedexpense" element={<PrivateRoute allowedRoles={['admin',"mensecretary"]}><MenApprovedExpense /></PrivateRoute>} />
          <Route path="menexpense" element={<PrivateRoute allowedRoles={['admin',"mensecretary"]}><MenExpense /></PrivateRoute>} />



          <Route path="womenfellowmembers" element={<PrivateRoute allowedRoles={['admin', 'secretary', "womensecretary", "womenaccountant"]}><WomenMember /></PrivateRoute>} />
          <Route path="womenfellowevent" element={<PrivateRoute allowedRoles={['admin', 'secretary', "womensecretary", "womenaccountant"]}><WomenFellowEvent /></PrivateRoute>} />
          <Route path="womenfellowevent/addwomenevent" element={<PrivateRoute allowedRoles={['admin', 'secretary', "womensecretary", "womenaccountant"]}><AddWomenEvent /></PrivateRoute>} />
          <Route path="womenfellowevent/editwomenevent/:id" element={<PrivateRoute allowedRoles={['admin', 'secretary', "womensecretary", "womenaccountant"]}><EditWomenEvent /></PrivateRoute>} />

          <Route path="womenactivities" element={<PrivateRoute allowedRoles={['admin', 'secretary', "womensecretary", "womenaccountant"]}><WomenActivities /></PrivateRoute>} />
          <Route path="womenauction" element={<PrivateRoute allowedRoles={['admin', 'secretary', "womensecretary", "womenaccountant"]}><WomenAuction /></PrivateRoute>} />
          <Route path="womenactionreport" element={<PrivateRoute allowedRoles={['admin', 'secretary', "womensecretary", "womenaccountant"]}><WomenAuctionReport /></PrivateRoute>} />

          <Route path="womenaddexpense" element={<PrivateRoute allowedRoles={['admin',"womenaccountant"]}><AddWomenFellowExpense /></PrivateRoute>} />
          <Route path="womenpaidexpense" element={<PrivateRoute allowedRoles={['admin',"womenaccountant"]}><WomenPaidExpense /></PrivateRoute>} />
          <Route path="womenapprovedexpense" element={<PrivateRoute allowedRoles={['admin',"womensecretary"]}><WomenApprovedExpense /></PrivateRoute>} />
          <Route path="womenexpense" element={<PrivateRoute allowedRoles={['admin',"womensecretary"]}><WomenExpense /></PrivateRoute>} />

          <Route path="couplelist" element={<PrivateRoute allowedRoles={['admin', 'couplesecretary', 'secretary', 'coupleaccountant']}><CoupleList /></PrivateRoute>} />

          <Route path="coupleaddexpense" element={<PrivateRoute allowedRoles={['admin',"coupleaccountant"]}><AddCoupleExpense /></PrivateRoute>} />
          <Route path="couplepaidexpense" element={<PrivateRoute allowedRoles={['admin',"coupleaccountant"]}><CouplePaidExpense /></PrivateRoute>} />
          <Route path="coupleapprovedexpense" element={<PrivateRoute allowedRoles={['admin',"couplesecretary"]}><CoupleApprovedExpense /></PrivateRoute>} />
          <Route path="coupleexpense" element={<PrivateRoute allowedRoles={['admin',"couplesecretary"]}><CoupleExpense /></PrivateRoute>} />

          <Route path="addharvestitem" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary']}><AddHarvestItem /></PrivateRoute>} />
          <Route path="addharvestauction" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary']}><HarvestAuction /></PrivateRoute>} />
          <Route path="harvestaucreport" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary']}><HarvestAucReport /></PrivateRoute>} />
          <Route path="subscribers" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'churchofficeworker']}><Subscribers /></PrivateRoute>} />
          <Route path="subscribers/addsubscription" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'churchofficeworker']}><AddSubscription /></PrivateRoute>} />
          <Route path="subscribers/subscribersdetails" element={<PrivateRoute allowedRoles={['admin', 'accountant', 'secretary', 'churchofficeworker']}><SubscriberDetails /></PrivateRoute>} />
          <Route path="bills" element={<PrivateRoute allowedRoles={['admin', 'churchofficeworker']}><BillsPages /></PrivateRoute>} />
          <Route path="bills/preview/:familyId" element={<PrivateRoute allowedRoles={['admin', 'churchofficeworker']}><BillPreview /></PrivateRoute>} />
          <Route path="usercontrol" element={<PrivateRoute allowedRoles={['admin', 'secretary']}><Usercontrol /></PrivateRoute>} />

          <Route path="minutes" element={<PrivateRoute allowedRoles={['accountant', 'secretary', 'pastorprimary', 'treasurer', 'dcmember']}><Minutes /></PrivateRoute>} />
          <Route path="agenda" element={<PrivateRoute allowedRoles={['accountant', 'secretary', 'pastorprimary', 'treasurer', 'dcmember']}><Agenda /></PrivateRoute>} />

          <Route path="choirlist" element={<PrivateRoute allowedRoles={['choiraccountant', 'choirsecretary', 'pastorprimary', 'admin']}><ChoirList /></PrivateRoute>} />
          <Route path="choirmaster" element={<PrivateRoute allowedRoles={['choiraccountant', 'choirsecretary', 'pastorprimary', 'admin']}><ChoirMaster /></PrivateRoute>} />
          <Route path="choirevent" element={<PrivateRoute allowedRoles={['choiraccountant', 'choirsecretary', 'pastorprimary', 'admin']}><ChoirEvent /></PrivateRoute>} />
          <Route path="choirnotification" element={<PrivateRoute allowedRoles={['choiraccountant', 'choirsecretary', 'pastorprimary', 'admin']}><ChoirNotification /></PrivateRoute>} />

          <Route path="choiraddexpense" element={<PrivateRoute allowedRoles={['admin',"choiraccountant"]}><AddChoirExpense /></PrivateRoute>} />
          <Route path="choirpaidexpense" element={<PrivateRoute allowedRoles={['admin',"choiraccountant"]}><ChoirPaidExpense /></PrivateRoute>} />
          <Route path="choirapprovedexpense" element={<PrivateRoute allowedRoles={['admin',"choirsecretary"]}><ChoirApprovedExpense /></PrivateRoute>} />
          <Route path="choirexpense" element={<PrivateRoute allowedRoles={['admin',"choirsecretary"]}><ChoirExpense /></PrivateRoute>} />

          <Route path="addcemeteryplots" element={<PrivateRoute allowedRoles={['admin',"cemeterymanager"]}><AddPlots /></PrivateRoute>} />
          <Route path="bookcemeteryslot" element={<PrivateRoute allowedRoles={['admin',"cemeterymanager"]}><BookSlots /></PrivateRoute>} />
          <Route path="reservedcemeteryslot" element={<PrivateRoute allowedRoles={['admin',"cemeterymanager"]}><ReservedSlots /></PrivateRoute>} />

          

        </Route>
      </Routes>
    </BrowserRouter>
    </React.Fragment>
  );
}

export default App;


