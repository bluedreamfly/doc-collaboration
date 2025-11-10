import React, { Component } from 'react';
import {
  Form,
  Input,
  Button
} from 'antd';

class AddProject extends Component {
  handleFinish = (values) => {
    this.props.addProject(values);
  };

  render() {
    const formItemLayout = {
      labelCol: { span: 6 },
      wrapperCol: { span: 14 }
    };
    return (
      <Form onFinish={this.handleFinish}>
        <Form.Item {...formItemLayout} label="项目名" name="name">
          <Input />
        </Form.Item>
        <Form.Item wrapperCol={{ span: 12, offset: 6 }}>
          <Button type="primary" htmlType="submit">
            添加
          </Button>
        </Form.Item>
      </Form>
    );
  }
}

export default AddProject;


