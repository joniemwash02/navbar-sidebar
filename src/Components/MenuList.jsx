import { Menu } from "antd";
import {
  HomeOutlined,
  DashboardOutlined,
  UserOutlined,
  FileTextOutlined,
  SettingOutlined,
  CheckSquareOutlined,
} from "@ant-design/icons";

const MenuList = ({darkTheme}) => {
  const items = [
    {
      key: "home",
      icon: <HomeOutlined />,
      label: "Home",
    },
    {
      key: "dashboard",
      icon: <DashboardOutlined />,
      label: "Dashboard",
    },
    {
      key: "users",
      icon: <UserOutlined />,
      label: "Users",
    },
    {
      key: "reports",
      icon: <FileTextOutlined />,
      label: "Reports",
    },

    // 👇 NEW TASK MENU WITH SUBMENU
    {
      key: "tasks",
      icon: <CheckSquareOutlined />,
      label: "Tasks",
      children: [
        {
          key: "task1",
          label: "Task 1",
        },
        {
          key: "task2",
          label: "Task 2",
        },
        {
          key: "task3",
          label: "Task 3",
          children: [
            {
              key: "task4",
              label: "Task 4",
            },
          ],
        },
      ],
    },

    {
      key: "settings",
      icon: <SettingOutlined />,
      label: "Settings",
    },
  ];

  return <Menu theme={darkTheme ? "dark" :"light"} mode="inline" items={items} className="menu-bar" />;
};

export default MenuList;
