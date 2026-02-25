import { 
  Asterisk, AsteriskSquare, Brain, Building2, Calendar, CheckCircle, Database, 
  DollarSign, FileIcon, FileText, FolderOpen, Globe, GraduationCap, HeartHandshake, 
  Home, HomeIcon, IndentDecrease, Leaf, LucideTarget, MessageCircleCode, MessageSquare, 
  Settings, Share2, Star, TrendingUp, UserCheck, UserPlus, Users, Wallet2,
  BookOpen, ClipboardList, MapPin, Phone, Shield, CreditCard, HardDrive,
  Package, Wrench, Award, FileCheck, Clock, Mail, Search, Target,
  BookOpenCheck, GraduationCap as Student, Calculator, FileQuestion,
  Briefcase, UserCog, ListTodo, Calendar as CalendarIcon, Video,
  BarChart3, PieChart, Receipt, Banknote, TrendingDown,
  Building, Utensils, CreditCard as Payment, UserX, Image,
  Box, Tag, Truck, Archive,
  DoorClosed,
  ToolCase,
  Building2Icon
} from "lucide-react";

export const sidebarMenu = [
  {
    label: "Dashboard",
    icon: HomeIcon,
    path: "",
  },
  {
    label: "Entity",
    icon: Building2,
    path: "entity",
    submenu: [
      {
        label: "Roriri Software Solutions",
        path: "roriri-software",
        icon: Building2Icon, // Tech company icon
        submenu: [
          { label: "Dashboard", path: "dashboard", icon: BarChart3 },
          { 
            label: "Enquiry Details", 
            path: "enquiry-details", 
            icon: MessageSquare,
            submenu: [
              {  
                icon: FolderOpen,
                label:'Project Enquiry',
                path: 'project-enquiry'
              },
              {  
                icon: Search,
                label:'All Enquiry',
                path: 'all-enquiry'
              }
            ]
          },
          { label: "Employee", path: "employee", icon: Users },
          { label: 'Attendance', path: 'attendance', icon: Clock },
          { label: 'Clients', path: 'clients', icon: UserCheck },
          { 
            label: 'Project Details', 
            path: 'project-details', 
            icon: Briefcase,
            submenu: [
              {  
                icon: Target,
                label:'Live Project',
                path: 'live-project'
              },
              {  
                icon: FileCheck,
                label:'Demo Project',
                path: 'demo-project'
              },
            ]
          },
          { label: 'Coordinator', path: 'coordinator', icon: UserCog },
          { label: 'Internship', path: 'internship', icon: GraduationCap },
          { label: 'MOU', path: 'mou', icon: FileCheck },
          { 
            label: 'Task Details', 
            path: 'task-details', 
            icon: ListTodo,
            submenu: [
              {  
                icon: UserPlus,
                label:'Add task',
                path: 'add-task'
              },
              {  
                icon: Users,
                label:'Assign Task',
                path: 'assign-task'
              },
              {  
                icon: ClipboardList,
                label:'Daily Report',
                path: 'daily-report'
              },
            ]
          },
          { 
            label: 'Meeting Details', 
            path: 'meeting-details', 
            icon: Video,
            submenu: [
              {  
                icon: CalendarIcon,
                label:'Meeting / Event',
                path: 'meeting'
              },
              {  
                icon: Archive,
                label:'Meeting Records',
                path: 'meeting-records'
              },
            ]
          }
        ],
      },
      {
        label: "NexgenIT Academy",
        path: "nexgenit-academy",
        icon: GraduationCap,
        submenu: [
          { label: "Dashboard", path: "dashboard", icon: BarChart3 },
          { label: "Trainee", path: "trainee", icon: Users },
          { label: "Subject", path: "subject", icon: BookOpen },
          { label: "Course", path: "course", icon: BookOpenCheck },
          { label: "Application", path: "application", icon: FileText },
          { label: "Mini Project", path: "mini-project", icon: FolderOpen },
          { label: "Complaint", path: "complaint", icon: MessageCircleCode },
          { label: "Payment Report", path: "payment-report", icon: Receipt },
          { label: "Project Task", path: "project-task", icon: CheckCircle },
          { label: "Daily Work Update", path: "daily-work-update", icon: ClipboardList },
        ],
      },
      {
        label: 'NexGen IT College',
        path: 'nexgen-college',
        icon: Building2,
        submenu: [
          { label: "Dashboard", path: "dashboard", icon: BarChart3 },
          { label: "Students", path: "students", icon: Users },
          { label: "Course", path: "course", icon: BookOpen },
          { label: "Subject", path: "subject", icon: BookOpenCheck },
          { label: "Enquiry", path: "enquiry", icon: MessageSquare },
          { label: "Contacts", path: "contacts", icon: Phone },
          { label: "Application", path: "application", icon: FileText },
        ]
      },
      {
        label: 'Nexemy',
        path: 'nexemy',
        icon: Globe,
       
      },
      {
        label: 'Riya IAS Academy',
        path: 'riya-ias',
        icon: Brain,
       
      },
      {
        label: 'Riya NEET Academy',
        path: 'riya-neet',
        icon: GraduationCap,
        
      },
      {
        label: 'Riya Consultancy',
        path: 'riya-consultancy',
        icon: Briefcase,
        
      },
      {
        label: 'Rithish Farms',
        path: 'rithish-farms',
        icon: Leaf,
        
      },
      {
        label: 'Roriri Foundation',
        path: 'roriri-foundation',
        icon: HeartHandshake,
       
      }
    ],
  },
  {
    label: 'Domain',
    icon: Globe,
    path: 'domain',
    submenu: [
      {
        label: "Plans",
        path: "plans",
        icon: FileText,
      },
      {
        label: "Referral",
        path: "referral",
        icon: Share2,
      },
      {
        label: "College Training",
        path: "college-training",
        icon: GraduationCap,
      },
      {
        label: "Sales",
        path: "sales",
        icon: TrendingUp,
      },
      {
        label: "Other Domain",
        path: "other-domain",
        icon: FolderOpen,
      }
    ]
  },
  {
    label: 'Official Menu',
    icon: FileText,
    path: 'official-menu',
    submenu: [
      {
        label: "Official Document",
        path: "official-document",
        icon: FileCheck,
      },
      {
        label: "Official Contact",
        path: "official-contact",
        icon: Phone,
      },
      {
        label: "Permissions",
        path: "permissions",
        icon: Shield,
      },
      {
        label: "Policy",
        path: "policy",
        icon: FileIcon,
      },
      {
        label: "Credit and Debit",
        path: "credit-and-debit",
        icon: CreditCard,
      },
      {
        label: "Data",
        path: "data",
        icon: HardDrive,
      }
    ]
  },
  {
    label: 'Asset',
    icon: Package,
    path: 'asset',
    submenu : [
      {
        label: 'Dashboard',
        path: 'dashboard',
        icon: BarChart3,
      },
      {
        label: 'Category',
        path: 'category',
        icon: Tag,
      },
      {
        label: 'Room',
        path: 'room',
        icon: DoorClosed,
      },
      {
        label: 'Vendor Details',
        path: 'vendor-details',
        icon: Truck,
      },
      {
        label: 'Asset Details',
        path: 'asset-details',
        icon: Box,
      },
      {
        label: 'Service Details',
        path: 'service-details',
        icon: ToolCase,
      }
    ]
  },
  {
    label: 'Industrial Visit',
    icon: Building,
    path: 'industrial-visit',
    submenu: [
      {
        label: "Dashboard",
        path: "dashboard",
        icon: BarChart3,
      },
      {
        label: "Client Details",
        path: "client-details",
        icon: Users,
      },
      {
        label: "Food Packages",
        path: "food-packages",
        icon: Utensils,
      },
      {
        label: "Payment Details",
        path: "payment-details",
        icon: Payment,
      },
      {
        label: "Enquiry",
        path: "enquiry",
        icon: MessageSquare,
      },
      {
        label: "Registration Details",
        path: "registration-details",
        icon: ClipboardList,
      },
      {
        label: "Banner",
        path: "banner",
        icon: Image,
      }
    ]
  },
  {
    label: 'Expense',
    icon: DollarSign,
    path: 'expense',
    submenu: [
      {
        label: 'Dashboard',
        path: 'dashboard',
        icon: PieChart,
      },
      {
        label: 'Category',
        path: 'category',
        icon: Tag,
      },
      {
        label: 'Sub Category',
        path: 'sub-category',
        icon: FileIcon,
      },
      {
        label: 'Expenses',
        path: 'expenses',
        icon: Receipt,
      },
      {
        label: 'Expense Report',
        path: 'expense-report',
        icon: BarChart3,
      },
      {
        label: 'Future Expenses',
        path: 'future-expense',
        icon: TrendingDown,
      }
    ]
  },
  {
    label: 'Database Report',
    icon: Database,
    path: 'database-report'
  },
  {
    label: 'Social Media',
    icon: Share2,
    path: 'social-media'
  },
  {
    label: 'Web Tracking',
    icon: TrendingUp,
    path: 'web-tracking'
  }
];