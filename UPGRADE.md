# 技术栈升级指南

## 概述

本次升级将项目从旧版技术栈迁移到现代化版本，主要包括：
- React 15.6 → React 18.3
- Ant Design 2.13 → Ant Design 5.22
- React Router 4.2 → React Router 6.28
- Webpack 3.5 → Webpack 5.97
- 其他构建工具和依赖的更新

## 主要变更

### 1. React 18 升级

#### 渲染 API 变更
**之前 (React 15/16):**
```javascript
import ReactDOM from 'react-dom';
ReactDOM.render(<App />, document.getElementById('root'));
```

**现在 (React 18):**
```javascript
import { createRoot } from 'react-dom/client';
const container = document.getElementById('root');
const root = createRoot(container);
root.render(<App />);
```

#### 生命周期方法更新
- `componentWillReceiveProps` → `componentDidUpdate`
- 所有 `UNSAFE_` 前缀的生命周期方法已被移除

**之前:**
```javascript
componentWillReceiveProps(nextProps) {
  this.setState({ data: nextProps.data });
}
```

**现在:**
```javascript
componentDidUpdate(prevProps) {
  if (prevProps.data !== this.props.data) {
    this.setState({ data: this.props.data });
  }
}
```

### 2. Ant Design 5 升级

#### CSS 导入变更
**之前 (Ant Design 2/3/4):**
```javascript
import 'antd/dist/antd.css';
```

**现在 (Ant Design 5):**
- 不再需要单独导入 CSS
- Ant Design 5 使用 CSS-in-JS，样式自动注入

#### Icon 组件变更
**之前:**
```javascript
import { Icon } from 'antd';
<Icon type="plus" />
```

**现在:**
```javascript
import { PlusOutlined } from '@ant-design/icons';
<PlusOutlined />
```

**Button 中的 icon 属性:**
```javascript
// 之前
<Button icon="delete" />

// 现在
<Button icon={<DeleteOutlined />} />
```

#### Modal API 变更
```javascript
// 之前
<Modal visible={visible} />

// 现在
<Modal open={visible} />
```

#### Form API 变更
**之前:**
```javascript
import { Form } from 'antd';

class MyForm extends Component {
  handleSubmit = (e) => {
    e.preventDefault();
    this.props.form.validateFields((err, values) => {
      if (!err) {
        // 处理表单数据
      }
    });
  };

  render() {
    const { getFieldDecorator } = this.props.form;
    return (
      <Form onSubmit={this.handleSubmit}>
        <Form.Item label="Name">
          {getFieldDecorator('name')(<Input />)}
        </Form.Item>
      </Form>
    );
  }
}

export default Form.create()(MyForm);
```

**现在:**
```javascript
import { Form, Input } from 'antd';

class MyForm extends Component {
  handleFinish = (values) => {
    // 处理表单数据
  };

  render() {
    return (
      <Form onFinish={this.handleFinish}>
        <Form.Item label="Name" name="name">
          <Input />
        </Form.Item>
      </Form>
    );
  }
}

export default MyForm;
```

#### Menu API 变更
**之前:**
```javascript
<Menu>
  <Menu.Item key="1">
    <Link to="/project">项目</Link>
  </Menu.Item>
</Menu>
```

**现在:**
```javascript
const menuItems = [
  {
    key: '1',
    label: <Link to="/project">项目</Link>
  }
];

<Menu items={menuItems} />
```

### 3. React Router 6 升级

#### 路由定义变更
**之前:**
```javascript
import { Route } from 'react-router-dom';

<Route path="/project" exact component={Project} />
<Route path="/project/:id" component={ProjectDetail} />
```

**现在:**
```javascript
import { Routes, Route } from 'react-router-dom';

<Routes>
  <Route path="/project" element={<Project />} />
  <Route path="/project/:id" element={<ProjectDetail />} />
</Routes>
```

#### 路由参数获取
**之前 (类组件):**
```javascript
class ProjectDetail extends Component {
  componentDidMount() {
    const { id } = this.props.match.params;
  }
}
```

**现在 (使用包装函数):**
```javascript
import { useParams } from 'react-router-dom';

class ProjectDetail extends Component {
  componentDidMount() {
    const { id } = this.props.params;
  }
}

// Wrapper component
export default function ProjectDetailWrapper(props) {
  const params = useParams();
  return <ProjectDetail {...props} params={params} />;
}
```

### 4. Webpack 5 升级

主要变更：
- `extract-text-webpack-plugin` → `mini-css-extract-plugin`
- `sw-precache-webpack-plugin` → `workbox-webpack-plugin`
- Node.js 内置模块 polyfills 需要手动配置
- 改进的 Tree Shaking 和代码分割

## 安装依赖

升级后需要重新安装依赖：

```bash
# 删除旧的依赖
rm -rf node_modules package-lock.json yarn.lock

# 安装新依赖（使用 npm）
npm install

# 或使用 yarn
yarn install
```

## 构建配置更新

由于 Webpack 5 的重大变更，可能需要更新以下配置文件：
- `config/webpack.config.dev.js`
- `config/webpack.config.prod.js`
- `scripts/build.js`
- `scripts/start.js`

注意：具体的构建配置更新需要根据项目的实际构建脚本进行调整。

## 兼容性注意事项

### 浏览器兼容性
- React 18 不再支持 IE 11
- 建议最低支持：Chrome 60+, Firefox 55+, Safari 12+, Edge 79+

### Node.js 版本要求
- 最低要求：Node.js 14.x
- 推荐使用：Node.js 18.x 或更高版本

## 测试清单

升级完成后，请测试以下功能：

- [ ] 项目列表加载
- [ ] 项目创建
- [ ] 项目详情查看
- [ ] 文档/目录的增删改查
- [ ] 接口文档的编辑和保存
- [ ] 表单提交和验证
- [ ] Loading 状态显示
- [ ] 错误提示信息

## 已知问题

1. **样式差异**: Ant Design 5 使用了新的设计系统，某些组件的默认样式可能有细微差异
2. **构建警告**: 可能会出现一些第三方库的 peer dependencies 警告，大多数情况下可以忽略
3. **开发服务器**: Webpack 5 的开发服务器配置可能需要调整热重载相关设置

## 回退方案

如果升级后出现严重问题，可以通过 git 回退：

```bash
git checkout <之前的commit-hash>
npm install
```

## 参考资料

- [React 18 升级指南](https://react.dev/blog/2022/03/08/react-18-upgrade-guide)
- [Ant Design 5 迁移文档](https://ant.design/docs/react/migration-v5)
- [React Router 6 迁移指南](https://reactrouter.com/en/main/upgrading/v5)
- [Webpack 5 迁移指南](https://webpack.js.org/migrate/5/)
