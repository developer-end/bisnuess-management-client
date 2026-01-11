// React & MUI
import { Box, Typography, Select, MenuItem, IconButton, List, ListItem, ListItemAvatar, ListItemText, Avatar } from '@mui/material';

// MUI Icons
import PeopleIcon from '@mui/icons-material/People';
import SchoolIcon from '@mui/icons-material/School';
import WorkIcon from '@mui/icons-material/Work';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import VisibilityIcon from '@mui/icons-material/Visibility';
import AddIcon from '@mui/icons-material/Add';
import MoreVertIcon from '@mui/icons-material/MoreVert';

// Recharts
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

// Date Pickers
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';
import dayjs from 'dayjs';

/* ========================================
   TypeScript Interfaces
   ======================================== */

interface SummaryCardData {
  title: string;
  value: number | string;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

interface GenderDistribution {
  name: string;
  value: number;
  color: string;
}

interface AttendanceData {
  day: string;
  totalPresent: number;
  totalAbsent: number;
}

interface NoticeItem {
  id: number;
  title: string;
  date: string;
  views: string;
  image: string;
}

/* ========================================
   Dummy Data Constants
   ======================================== */

// Dashboard color palette
const DASHBOARD_COLORS = {
  primary: '#C9B037',      // Antique gold
  secondary: '#8B7355',    // Dark antique gold
  tertiary: '#A0826D',     // Warm brown-gold
  accent: '#D4A574',       // Light bronze-gold
};

// Summary cards data
const summaryData: SummaryCardData[] = [
  {
    title: "Total Students",
    value: 2500,
    icon: <PeopleIcon />,
    color: DASHBOARD_COLORS.primary,
    bgColor: "rgba(201, 176, 55, 0.1)"
  },
  {
    title: "Total Teachers",
    value: 150,
    icon: <SchoolIcon />,
    color: DASHBOARD_COLORS.tertiary,
    bgColor: "rgba(160, 130, 109, 0.1)"
  },
  {
    title: "Total Employee",
    value: 600,
    icon: <WorkIcon />,
    color: DASHBOARD_COLORS.secondary,
    bgColor: "rgba(139, 115, 85, 0.1)"
  },
  {
    title: "Total Earnings",
    value: "$10,000",
    icon: <AttachMoneyIcon />,
    color: DASHBOARD_COLORS.accent,
    bgColor: "rgba(212, 165, 116, 0.1)"
  }
];

// Gender distribution
const genderDistribution: GenderDistribution[] = [
  { name: "Boys", value: 1500, color: DASHBOARD_COLORS.primary },
  { name: "Girls", value: 1000, color: DASHBOARD_COLORS.secondary }
];

// Weekly attendance data
const attendanceData: AttendanceData[] = [
  { day: "Mon", totalPresent: 280, totalAbsent: 80 },
  { day: "Tue", totalPresent: 250, totalAbsent: 40 },
  { day: "Wed", totalPresent: 270, totalAbsent: 50 },
  { day: "Thu", totalPresent: 180, totalAbsent: 60 },
  { day: "Fri", totalPresent: 240, totalAbsent: 50 },
  { day: "Sat", totalPresent: 300, totalAbsent: 30 }
];

// Notice board items
const noticeData: NoticeItem[] = [
  {
    id: 1,
    title: "School annual sports day celebration 2023",
    date: "20 July, 2023",
    views: "20k",
    image: "https://via.placeholder.com/60"
  },
  {
    id: 2,
    title: "Annual Function celebration 2023-24",
    date: "05 July, 2023",
    views: "15k",
    image: "https://via.placeholder.com/60"
  },
  {
    id: 3,
    title: "Mid term examination routine published",
    date: "15 June, 2023",
    views: "22k",
    image: "https://via.placeholder.com/60"
  },
  {
    id: 4,
    title: "Inter school annual painting competition",
    date: "18 May, 2023",
    views: "18k",
    image: "https://via.placeholder.com/60"
  }
];

/* ========================================
   SummaryCard Component
   ======================================== */

const SummaryCard = ({ title, value, icon, color, bgColor }: SummaryCardData) => {
  return (
    <Box
      sx={{
        backgroundColor: 'var(--bg-secondary)',
        borderRadius: 2,
        padding: 2.5,
        minHeight: '120px',
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
        boxShadow: '0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08)',
        transition: 'box-shadow 0.3s ease',
        '&:hover': {
          boxShadow: '0 4px 6px rgba(0,0,0,0.12), 0 2px 4px rgba(0,0,0,0.08)',
        }
      }}
    >
      {/* Icon container */}
      <Box
        sx={{
          width: 48,
          height: 48,
          borderRadius: '50%',
          backgroundColor: bgColor,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: color,
        }}
      >
        {icon}
      </Box>

      {/* Content */}
      <Box>
        <Typography
          variant="body2"
          sx={{
            color: 'var(--text-primary)',
            opacity: 0.7,
            fontSize: '0.875rem',
            mb: 0.5
          }}
        >
          {title}
        </Typography>
        <Typography
          variant="h4"
          sx={{
            color: 'var(--text-primary)',
            fontWeight: 600
          }}
        >
          {typeof value === 'number' ? value.toLocaleString() : value}
        </Typography>
      </Box>
    </Box>
  );
};

/* ========================================
   GenderDistributionChart Component
   ======================================== */

const GenderDistributionChart = () => {
  const totalStudents = genderDistribution.reduce((sum, item) => sum + item.value, 0);

  return (
    <ResponsiveContainer width="100%" height={350}>
      <PieChart>
        <Pie
          data={genderDistribution as any}
          cx="50%"
          cy="50%"
          innerRadius={80}
          outerRadius={120}
          dataKey="value"
          label={false}
        >
          {genderDistribution.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        {/* Center text */}
        <text
          x="50%"
          y="50%"
          textAnchor="middle"
          dominantBaseline="middle"
          style={{ fontSize: '48px', fontWeight: 600, fill: 'var(--text-primary)' }}
        >
          {totalStudents}
        </text>
        <Legend
          layout="horizontal"
          align="center"
          verticalAlign="bottom"
          iconType="circle"
          formatter={(value, entry: any) => `${value}: ${entry.payload.value}`}
        />
        <Tooltip
          contentStyle={{
            backgroundColor: 'var(--bg-secondary)',
            color: 'var(--text-primary)',
            borderRadius: '8px',
            border: '1px solid rgba(0,0,0,0.1)'
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
};

/* ========================================
   AttendanceBarChart Component
   ======================================== */

const AttendanceBarChart = () => {
  return (
    <Box>
      {/* Header with filters */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, alignItems: 'center' }}>
        <Typography variant="h6" sx={{ color: 'var(--text-primary)', fontWeight: 600 }}>
          Attendance
        </Typography>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Select
            value="thisweek"
            size="small"
            sx={{
              fontSize: '0.875rem',
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: 'rgba(0,0,0,0.2)',
              }
            }}
          >
            <MenuItem value="thisweek">This week</MenuItem>
            <MenuItem value="lastweek">Last week</MenuItem>
          </Select>
          <Select
            value="class10"
            size="small"
            sx={{
              fontSize: '0.875rem',
              '& .MuiOutlinedInput-notchedOutline': {
                borderColor: 'rgba(0,0,0,0.2)',
              }
            }}
          >
            <MenuItem value="class10">Class 10</MenuItem>
            <MenuItem value="class9">Class 9</MenuItem>
            <MenuItem value="class8">Class 8</MenuItem>
          </Select>
        </Box>
      </Box>

      {/* Bar Chart */}
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={attendanceData}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.1)" />
          <XAxis dataKey="day" stroke="var(--text-primary)" />
          <YAxis domain={[0, 300]} stroke="var(--text-primary)" />
          <Tooltip
            contentStyle={{
              backgroundColor: 'var(--bg-secondary)',
              color: 'var(--text-primary)',
              borderRadius: '8px',
              border: '1px solid rgba(0,0,0,0.1)'
            }}
          />
          <Legend />
          <Bar dataKey="totalPresent" fill={DASHBOARD_COLORS.primary} name="Total Present" />
          <Bar dataKey="totalAbsent" fill={DASHBOARD_COLORS.secondary} name="Total Absent" />
        </BarChart>
      </ResponsiveContainer>
    </Box>
  );
};

/* ========================================
   NoticeBoard Component
   ======================================== */

const NoticeBoard = () => {
  return (
    <Box sx={{ backgroundColor: 'var(--bg-secondary)', borderRadius: 2, padding: 2.5, boxShadow: '0 1px 3px rgba(0,0,0,0.12)' }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, alignItems: 'center' }}>
        <Typography variant="h6" sx={{ color: 'var(--text-primary)', fontWeight: 600 }}>
          Notice Board
        </Typography>
        <IconButton
          size="small"
          sx={{
            bgcolor: DASHBOARD_COLORS.primary,
            color: 'white',
            '&:hover': {
              bgcolor: DASHBOARD_COLORS.primary,
              opacity: 0.9,
            }
          }}
        >
          <AddIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Notice List */}
      <List sx={{ padding: 0 }}>
        {noticeData.map((notice, index) => (
          <ListItem
            key={notice.id}
            sx={{
              padding: '12px 0',
              borderBottom: index < noticeData.length - 1 ? '1px solid rgba(0,0,0,0.08)' : 'none',
            }}
            secondaryAction={
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <VisibilityIcon fontSize="small" sx={{ color: DASHBOARD_COLORS.primary }} />
                  <Typography variant="body2" sx={{ color: 'var(--text-primary)' }}>
                    {notice.views}
                  </Typography>
                </Box>
                <IconButton size="small">
                  <MoreVertIcon fontSize="small" />
                </IconButton>
              </Box>
            }
          >
            <ListItemAvatar>
              <Avatar
                variant="rounded"
                src={notice.image}
                sx={{
                  width: 60,
                  height: 60,
                  bgcolor: DASHBOARD_COLORS.primary,
                  marginRight: 1.5
                }}
              />
            </ListItemAvatar>
            <ListItemText
              primary={notice.title}
              secondary={notice.date}
              primaryTypographyProps={{
                variant: 'body2',
                fontWeight: 500,
                color: 'var(--text-primary)',
                sx: { mb: 0.5 }
              }}
              secondaryTypographyProps={{
                variant: 'caption',
                color: 'var(--text-primary)',
                sx: { opacity: 0.6 }
              }}
              sx={{ pr: 8 }}
            />
          </ListItem>
        ))}
      </List>
    </Box>
  );
};

/* ========================================
   EventCalendar Component
   ======================================== */

const EventCalendar = () => {
  return (
    <Box sx={{ backgroundColor: 'var(--bg-secondary)', borderRadius: 2, padding: 2.5, boxShadow: '0 1px 3px rgba(0,0,0,0.12)' }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2, alignItems: 'center' }}>
        <Typography variant="h6" sx={{ color: 'var(--text-primary)', fontWeight: 600 }}>
          Event Calendar
        </Typography>
        <IconButton size="small">
          <MoreVertIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* Calendar */}
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DateCalendar
          defaultValue={dayjs('2023-07-20')}
          views={['day']}
          sx={{
            width: '100%',
            '& .MuiPickersDay-root': {
              color: 'var(--text-primary)',
            },
            '& .MuiPickersDay-root.Mui-selected': {
              backgroundColor: DASHBOARD_COLORS.primary,
            },
            '& .MuiDayCalendar-weekDayLabel': {
              color: 'var(--text-primary)',
            },
            '& .MuiPickersCalendarHeader-label': {
              color: 'var(--text-primary)',
            },
            '& .MuiSvgIcon-root': {
              color: 'var(--text-primary)',
            },
          }}
        />
      </LocalizationProvider>
    </Box>
  );
};

/* ========================================
   Main Dashboard Component
   ======================================== */

const Dashboard = () => {
  return (
    <Box sx={{ width: '100%', height: '100%' }}>
      {/* Row 1: Summary Cards - 4 columns */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)'
          },
          gap: 3,
          mb: 3
        }}
      >
        {summaryData.map((item) => (
          <SummaryCard key={item.title} {...item} />
        ))}
      </Box>

      {/* Row 2: Charts - 2 columns */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            md: 'repeat(2, 1fr)'
          },
          gap: 3,
          mb: 3
        }}
      >
        {/* Gender Distribution Chart */}
        <Box
          sx={{
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: 2,
            padding: 2.5,
            boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
            minHeight: '400px',
          }}
        >
          <Typography
            variant="h6"
            sx={{
              mb: 2,
              color: 'var(--text-primary)',
              fontWeight: 600
            }}
          >
            Total Students by Gender
          </Typography>
          <GenderDistributionChart />
        </Box>

        {/* Attendance Bar Chart */}
        <Box
          sx={{
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: 2,
            padding: 2.5,
            boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
            minHeight: '400px',
          }}
        >
          <AttendanceBarChart />
        </Box>
      </Box>

      {/* Row 3: Notice Board & Calendar - 2 columns */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            md: 'repeat(2, 1fr)'
          },
          gap: 3
        }}
      >
        {/* Notice Board */}
        <NoticeBoard />

        {/* Event Calendar */}
        <EventCalendar />
      </Box>
    </Box>
  );
};

export default Dashboard;
