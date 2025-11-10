import React, { Component } from 'react';
import { Modal, Spin } from 'antd';
import projectAPI from 'api/project'
import ProjectList from './list';
import AddProject from './add';
import './style.scss';

export default class Project extends Component {
  state = {
    list: [],
    modalVisible: false,
    loading: false
  };

  componentDidMount() {
    this.setState({ loading: true });
    projectAPI.fetchProjects()
      .then(res => {
        this.setState({list: res.data.data || [], loading: false})
      })
      .catch(err => {
        console.error('获取项目列表失败:', err);
        this.setState({ loading: false });
      })
  }

  render() {
    const { list, modalVisible, loading } = this.state;
    return (
      <div className="project">
        <Spin spinning={loading}>
          <ProjectList list={list} addProject={() => this.setState({modalVisible: true})}/>
        <Modal
          title="添加项目"
          onCancel={() => this.setState({ modalVisible: false })}
          footer={null}
          visible={modalVisible}
        >
          <AddProject addProject={this.addProject}/>
        </Modal>
        </Spin>
      </div>
    );
  }

  addProject = (values) => {
    let { name } = values;
    this.setState({ loading: true });
    projectAPI.addProject({name})
      .then(res => {
        if (res.data.code === 0) {
          let plist = this.state.list.slice(0);
          plist.push(res.data.data || {})
          this.setState({list: plist, modalVisible: false, loading: false})
        } else {
          this.setState({ loading: false });
        }
      })
      .catch(err => {
        console.error('添加项目失败:', err);
        this.setState({ loading: false });
      })
  };
}
