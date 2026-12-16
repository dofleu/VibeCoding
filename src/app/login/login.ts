import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

const assets = {
  avatar: 'https://www.figma.com/api/mcp/asset/7a9963ff-7f74-4d0e-bd23-cee825c060c1.png',
  logo: 'https://www.figma.com/api/mcp/asset/568a59d8-95f4-48e3-a40f-b6218ad3d4fd.png',
  notification: 'https://www.figma.com/api/mcp/asset/708caec4-b311-4ef8-83b8-3db379cc62b2.svg',
  chevron: 'https://www.figma.com/api/mcp/asset/6af7e00c-de69-4b6f-a379-d1154f04bbc1.svg',
  envelope: 'https://www.figma.com/api/mcp/asset/d1d59e60-ec58-4716-b80e-149ad975c446.svg',
  lock: 'https://www.figma.com/api/mcp/asset/8317ef0f-5b63-417e-b7eb-df6c56fc94ae.svg',
  illustration: 'https://www.figma.com/api/mcp/asset/664b44a0-68d9-42c2-ab41-cc12ffd6209c.svg',
};

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  protected readonly assets = assets;
  protected email = '';
  protected password = '';
  protected submitted = false;

  protected submit(): void {
    this.submitted = true;
  }
}