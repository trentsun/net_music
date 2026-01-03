const http = require('http');
const https = require('https');

// 测试API服务器是否运行
function testServer(port = 4001) {
  return new Promise((resolve, reject) => {
    const req = http.get(`http://localhost:${port}`, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        resolve({ status: res.statusCode, data });
      });
    });
    
    req.on('error', (err) => {
      reject(err);
    });
    
    req.setTimeout(5000, () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });
  });
}

// 测试登录接口
function testLogin(port = 4001) {
  return new Promise((resolve, reject) => {
    // 使用手机号登录接口（需要真实的手机号和密码，这里只测试接口是否存在）
    const testData = JSON.stringify({
      phone: 'test',
      password: 'test'
    });
    
    const options = {
      hostname: 'localhost',
      port: port,
      path: '/login/cellphone?phone=test&password=test',
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    };
    
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(data);
          resolve({ status: res.statusCode, data: jsonData });
        } catch (e) {
          resolve({ status: res.statusCode, data: data });
        }
      });
    });
    
    req.on('error', (err) => {
      reject(err);
    });
    
    req.setTimeout(5000, () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });
    
    req.end();
  });
}

// 测试获取音乐接口（不需要登录）
function testMusicAPI(port = 4001) {
  return new Promise((resolve, reject) => {
    // 测试搜索接口
    const keywords = encodeURIComponent('海阔天空');
    const options = {
      hostname: 'localhost',
      port: port,
      path: `/search?keywords=${keywords}`,
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      }
    };
    
    const req = http.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(data);
          resolve({ status: res.statusCode, data: jsonData });
        } catch (e) {
          resolve({ status: res.statusCode, data: data });
        }
      });
    });
    
    req.on('error', (err) => {
      reject(err);
    });
    
    req.setTimeout(5000, () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });
    
    req.end();
  });
}

// 主测试函数
async function runTests() {
  console.log('开始测试 NeteaseCloudMusicApi...\n');
  
  // 测试1: 检查服务器是否运行
  console.log('测试1: 检查服务器是否运行...');
  try {
    const serverResult = await testServer(4001);
    console.log('✓ 服务器运行正常');
    console.log(`  状态码: ${serverResult.status}`);
    console.log(`  响应: ${serverResult.data.substring(0, 100)}...\n`);
  } catch (err) {
    console.log('✗ 服务器未运行或无法连接');
    console.log(`  错误: ${err.message}\n`);
    console.log('请先运行: npx NeteaseCloudMusicApi --port 4001');
    process.exit(1);
  }
  
  // 测试2: 测试搜索接口（不需要登录）
  console.log('测试2: 测试搜索接口（获取音乐数据）...');
  try {
    const musicResult = await testMusicAPI(4001);
    console.log('✓ 搜索接口可访问');
    console.log(`  状态码: ${musicResult.status}`);
    if (musicResult.data && musicResult.data.code) {
      if (musicResult.data.code === 200) {
        console.log('  ✓ 接口返回成功');
        if (musicResult.data.result && musicResult.data.result.songs) {
          console.log(`  ✓ 找到 ${musicResult.data.result.songs.length} 首歌曲`);
        }
      } else {
        console.log(`  ⚠ 接口返回错误码: ${musicResult.data.code}`);
        console.log(`  消息: ${musicResult.data.msg || '未知错误'}`);
      }
    }
    console.log('');
  } catch (err) {
    console.log('✗ 搜索接口测试失败');
    console.log(`  错误: ${err.message}\n`);
  }
  
  // 测试3: 测试登录接口（使用测试账号，预期会失败，但可以验证接口存在）
  console.log('测试3: 测试登录接口...');
  try {
    const loginResult = await testLogin(4001);
    console.log('✓ 登录接口可访问');
    console.log(`  状态码: ${loginResult.status}`);
    if (loginResult.data && loginResult.data.code !== undefined) {
      if (loginResult.data.code === 200) {
        console.log('  ✓ 登录成功（使用测试账号）');
      } else {
        console.log(`  ✓ 登录接口正常响应（预期失败，因为使用测试账号）`);
        console.log(`  错误码: ${loginResult.data.code}`);
        console.log(`  消息: ${loginResult.data.msg || loginResult.data.message || '需要真实账号'}`);
      }
    }
    console.log('');
  } catch (err) {
    console.log('✗ 登录接口测试失败');
    console.log(`  错误: ${err.message}\n`);
  }
  
  console.log('测试完成！');
  console.log('\n总结:');
  console.log('- 如果服务器运行正常，说明项目可以启动');
  console.log('- 如果搜索接口返回数据，说明接口数据请求功能正常');
  console.log('- 如果登录接口可以访问，说明登录接口存在（需要真实账号才能成功登录）');
}

// 运行测试
runTests().catch(console.error);

