import { Button, Layout, theme } from "antd";
import Logo from "./Components/Logo";
import MenuList from "./Components/MenuList";
import ToggleThemeButton from "./Components/ToggleThemeButton";
import { MenuFoldOutlined, MenuUnfoldOutlined } from "@ant-design/icons";
import { useState } from "react";
const { Header, Sider } = Layout;
function App() {
  const [darkTheme, setDarktheme] = useState(true);
  const tuggleTheme = () => {
    setDarktheme(!darkTheme);
  };
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBGcontainer },
  } = theme.useToken();

  return (
    <Layout>
      <Sider
        collapsed={collapsed}
        collapsible
        trigger={null}
        className="sidebar"
        theme={darkTheme ? "dark" : "light"}
      >
        <Logo />
        <MenuList darkTheme={darkTheme} />
        <ToggleThemeButton darkTheme={darkTheme} tuggleTheme={tuggleTheme} />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: "#1677ff" }}>
          <Button
            type="text"
            className="toggle"
            onClick={() => setCollapsed(!collapsed)}
            icon={collapsed ? <MenuFoldOutlined style={{color: "white"}}/> : <MenuUnfoldOutlined style={{color: "white"}}/>}
          />        </Header>
      </Layout>
    </Layout>
  );
}

export default App;
