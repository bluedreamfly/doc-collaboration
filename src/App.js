import React, { Component } from 'react';
import { Layout, Menu } from 'antd';
import { Routes, Route, Link } from 'react-router-dom';
import Project from './containers/project';
import ProjectDetail from 'containers/project/detail';
import './App.scss';

const { Header, Content } = Layout;

class App extends Component {
  render() {
    const menuItems = [
      {
        key: '1',
        label: <Link to="/project">项目</Link>
      }
    ];

    return (
      <div className="app">
        <Layout className="app__container">
          <Header className="app__header">
            <Menu
              theme="dark"
              mode="horizontal"
              defaultSelectedKeys={['1']}
              className="app__header__menu"
              items={menuItems}
            />
            <div className="app__header__userinfo">
              <img
                className="avator"
                alt="avator"
                src="//tva4.sinaimg.cn/crop.52.17.156.156.180/a7c74231jw8f7d9zqcjz4j2064064a9z.jpg"
              />
              <span className="name">用户</span>
            </div>
          </Header>
          <Content className="app__content">
            <Routes>
              <Route path="/project" element={<Project />} />
              <Route path="/project/:id" element={<ProjectDetail />} />
            </Routes>
          </Content>
        </Layout>
      </div>
    );
  }
}

export default App;
