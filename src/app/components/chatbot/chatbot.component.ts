import {
  Component,
  OnInit,
  ViewChild,
  ElementRef,
  AfterViewChecked,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatbotService, Message } from '../../services/chatbot.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.css',
})
export class ChatbotComponent implements OnInit, AfterViewChecked {
  @ViewChild('messagesContainer') private messagesContainer!: ElementRef;

  isChatOpen = false;
  userMessage = '';
  messages$!: Observable<Message[]>;
  unreadCount = 0;
  showSuggestions = true;

  suggestions = [
    'Track my order',
    'Shipping info',
    'Payment methods',
    'Returns & Refunds',
    'Product search',
  ];

  constructor(private chatbotService: ChatbotService) {}

  ngOnInit(): void {
    this.messages$ = this.chatbotService.getMessages();
  }

  ngAfterViewChecked(): void {
    this.scrollToBottom();
  }

  toggleChat(): void {
    this.isChatOpen = !this.isChatOpen;
    if (this.isChatOpen) {
      this.unreadCount = 0;
    }
    setTimeout(() => {
      this.scrollToBottom();
    }, 100);
  }

  closeChat(): void {
    this.isChatOpen = false;
  }

  onSendMessage(): void {
    if (this.userMessage.trim()) {
      this.sendMessage(this.userMessage);
    }
  }

  sendMessage(message: string): void {
    this.userMessage = '';
    this.showSuggestions = false;
    this.chatbotService.processUserMessage(message);
    setTimeout(() => {
      this.scrollToBottom();
    }, 100);
  }

  clearChat(): void {
    if (confirm('Clear chat history?')) {
      this.chatbotService.clearMessages();
      this.showSuggestions = true;
      this.userMessage = '';
    }
  }

  private scrollToBottom(): void {
    try {
      if (this.messagesContainer) {
        this.messagesContainer.nativeElement.scrollTop =
          this.messagesContainer.nativeElement.scrollHeight;
      }
    } catch (err) {
      // Ignore scroll errors
    }
  }
}
