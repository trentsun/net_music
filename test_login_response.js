const http = require('http');

// 测试登录接口返回的信息
function testLoginResponse(port = 4001) {
  return new Promise((resolve, reject) => {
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
          resolve({ status: res.statusCode, headers: res.headers, data: jsonData });
        } catch (e) {
          resolve({ status: res.statusCode, headers: res.headers, data: data });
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

// 查看文档中关于登录返回的说明
async function analyzeLoginResponse() {
  console.log('分析登录接口返回信息...\n');
  
  try {
    const result = await testLoginResponse(4001);
    
    console.log('=== 登录接口响应分析 ===\n');
    console.log('状态码:', result.status);
    console.log('\n响应头信息:');
    console.log(JSON.stringify(result.headers, null, 2));
    
    console.log('\n响应体信息:');
    if (typeof result.data === 'object') {
      console.log(JSON.stringify(result.data, null, 2));
      
      // 分析返回的数据结构
      console.log('\n=== 数据结构分析 ===');
      if (result.data.code === 200) {
        console.log('✓ 登录成功！');
        console.log('\n登录成功时返回的关键信息:');
        if (result.data.profile) {
          console.log('- profile: 用户信息对象');
          console.log('  - userId: 用户ID');
          console.log('  - nickname: 昵称');
          console.log('  - avatarUrl: 头像URL');
        }
        if (result.data.account) {
          console.log('- account: 账号信息对象');
          console.log('  - id: 账号ID');
        }
        if (result.data.cookie) {
          console.log('- cookie: 登录凭证（重要！）');
          console.log('  这是后续请求需要的认证信息');
        }
        if (result.data.token) {
          console.log('- token: 访问令牌');
        }
      } else {
        console.log('✗ 登录失败（使用测试账号，这是预期的）');
        console.log('错误码:', result.data.code);
        console.log('错误消息:', result.data.msg || result.data.message);
        console.log('\n说明: 使用真实账号登录成功后，会返回:');
        console.log('1. cookie - 这是最重要的认证信息，需要在后续请求中使用');
        console.log('2. profile - 用户基本信息');
        console.log('3. account - 账号信息');
        console.log('4. token - 访问令牌（如果有）');
      }
    } else {
      console.log('响应数据:', result.data);
    }
    
    console.log('\n=== 使用说明 ===');
    console.log('1. 登录成功后，会返回 cookie 信息');
    console.log('2. 后续需要认证的请求，需要在请求头中携带 cookie');
    console.log('3. 格式: Cookie: ' + (result.data.cookie || '登录成功后会返回此字段'));
    console.log('4. 或者使用 Set-Cookie 响应头中的信息');
    
  } catch (err) {
    console.error('测试失败:', err.message);
  }
}

analyzeLoginResponse();

