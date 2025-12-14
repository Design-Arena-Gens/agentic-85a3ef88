'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  MessageCircle,
  Users,
  Shield,
  Crown,
  UserPlus,
  UserMinus,
  Ban,
  CheckCircle,
  AlertTriangle,
  Bell,
  Settings,
  BarChart3,
  Zap,
  Award,
  TrendingUp,
  MessageSquare,
  Clock
} from 'lucide-react'

interface Member {
  id: string
  name: string
  role: 'admin' | 'moderator' | 'member'
  joinDate: string
  messageCount: number
  warnings: number
  status: 'active' | 'warned' | 'muted' | 'banned'
}

interface Rule {
  id: string
  title: string
  description: string
  enabled: boolean
}

interface Activity {
  id: string
  type: 'join' | 'leave' | 'warn' | 'ban' | 'promote' | 'message'
  user: string
  timestamp: string
  details: string
}

export default function Home() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'members' | 'rules' | 'activity'>('dashboard')
  const [members, setMembers] = useState<Member[]>([
    { id: '1', name: 'Rahul Kumar', role: 'admin', joinDate: '2024-01-15', messageCount: 1250, warnings: 0, status: 'active' },
    { id: '2', name: 'Priya Singh', role: 'moderator', joinDate: '2024-02-20', messageCount: 890, warnings: 0, status: 'active' },
    { id: '3', name: 'Amit Patel', role: 'member', joinDate: '2024-03-10', messageCount: 450, warnings: 1, status: 'warned' },
    { id: '4', name: 'Sneha Sharma', role: 'member', joinDate: '2024-04-05', messageCount: 320, warnings: 0, status: 'active' },
    { id: '5', name: 'Rohan Verma', role: 'member', joinDate: '2024-05-12', messageCount: 180, warnings: 2, status: 'muted' },
  ])

  const [rules, setRules] = useState<Rule[]>([
    { id: '1', title: 'Auto-Welcome', description: 'Automatically welcome new members with a custom message', enabled: true },
    { id: '2', title: 'Spam Detection', description: 'Detect and warn users sending repetitive messages', enabled: true },
    { id: '3', title: 'Link Protection', description: 'Prevent unauthorized links from being shared', enabled: true },
    { id: '4', title: 'Profanity Filter', description: 'Automatically filter inappropriate language', enabled: true },
    { id: '5', title: 'Anti-Raid', description: 'Protect against mass join attacks', enabled: true },
    { id: '6', title: 'Activity Tracking', description: 'Track member activity and engagement', enabled: true },
  ])

  const [activities, setActivities] = useState<Activity[]>([
    { id: '1', type: 'join', user: 'Neha Roy', timestamp: '2 mins ago', details: 'Joined the group' },
    { id: '2', type: 'warn', user: 'Rohan Verma', timestamp: '15 mins ago', details: 'Warning for spam' },
    { id: '3', type: 'message', user: 'Priya Singh', timestamp: '23 mins ago', details: 'Sent a message' },
    { id: '4', type: 'promote', user: 'Amit Patel', timestamp: '1 hour ago', details: 'Promoted to moderator' },
    { id: '5', type: 'leave', user: 'Karan Mehta', timestamp: '2 hours ago', details: 'Left the group' },
  ])

  const stats = {
    totalMembers: 156,
    activeToday: 89,
    messagesTotal: 12450,
    warningsIssued: 23,
  }

  const toggleRule = (ruleId: string) => {
    setRules(rules.map(rule =>
      rule.id === ruleId ? { ...rule, enabled: !rule.enabled } : rule
    ))
  }

  const getActivityIcon = (type: string) => {
    switch(type) {
      case 'join': return <UserPlus className="w-4 h-4 text-green-500" />
      case 'leave': return <UserMinus className="w-4 h-4 text-gray-500" />
      case 'warn': return <AlertTriangle className="w-4 h-4 text-yellow-500" />
      case 'ban': return <Ban className="w-4 h-4 text-red-500" />
      case 'promote': return <Crown className="w-4 h-4 text-purple-500" />
      case 'message': return <MessageSquare className="w-4 h-4 text-blue-500" />
      default: return <Bell className="w-4 h-4" />
    }
  }

  const getRoleColor = (role: string) => {
    switch(role) {
      case 'admin': return 'text-red-500'
      case 'moderator': return 'text-purple-500'
      default: return 'text-gray-500'
    }
  }

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'active': return 'bg-green-100 text-green-700'
      case 'warned': return 'bg-yellow-100 text-yellow-700'
      case 'muted': return 'bg-orange-100 text-orange-700'
      case 'banned': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-whatsapp-dark text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-whatsapp-green rounded-xl">
                <MessageCircle className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">WhatsApp Guild Manager</h1>
                <p className="text-green-200 text-sm">AI-Powered Group Management Agent</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button className="p-2 bg-whatsapp-light rounded-lg hover:bg-whatsapp-green transition">
                <Bell className="w-5 h-5" />
              </button>
              <button className="p-2 bg-whatsapp-light rounded-lg hover:bg-whatsapp-green transition">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="container mx-auto px-4 mt-6">
        <div className="flex gap-2 bg-white p-2 rounded-xl shadow-md">
          {[
            { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
            { id: 'members', label: 'Members', icon: Users },
            { id: 'rules', label: 'Rules', icon: Shield },
            { id: 'activity', label: 'Activity', icon: Clock },
          ].map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg transition ${
                  activeTab === tab.id
                    ? 'bg-whatsapp-green text-white shadow-md'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-semibold">{tab.label}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white p-6 rounded-xl shadow-md border-l-4 border-blue-500"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-500 text-sm">Total Members</p>
                      <p className="text-3xl font-bold text-gray-800">{stats.totalMembers}</p>
                    </div>
                    <Users className="w-12 h-12 text-blue-500 opacity-20" />
                  </div>
                  <div className="mt-2 flex items-center gap-1 text-green-600 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>+12 this week</span>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white p-6 rounded-xl shadow-md border-l-4 border-green-500"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-500 text-sm">Active Today</p>
                      <p className="text-3xl font-bold text-gray-800">{stats.activeToday}</p>
                    </div>
                    <Zap className="w-12 h-12 text-green-500 opacity-20" />
                  </div>
                  <div className="mt-2 flex items-center gap-1 text-green-600 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>57% engagement</span>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white p-6 rounded-xl shadow-md border-l-4 border-purple-500"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-500 text-sm">Total Messages</p>
                      <p className="text-3xl font-bold text-gray-800">{stats.messagesTotal.toLocaleString()}</p>
                    </div>
                    <MessageSquare className="w-12 h-12 text-purple-500 opacity-20" />
                  </div>
                  <div className="mt-2 flex items-center gap-1 text-green-600 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>+234 today</span>
                  </div>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="bg-white p-6 rounded-xl shadow-md border-l-4 border-yellow-500"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-500 text-sm">Warnings Issued</p>
                      <p className="text-3xl font-bold text-gray-800">{stats.warningsIssued}</p>
                    </div>
                    <AlertTriangle className="w-12 h-12 text-yellow-500 opacity-20" />
                  </div>
                  <div className="mt-2 flex items-center gap-1 text-red-600 text-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span>3 this week</span>
                  </div>
                </motion.div>
              </div>

              {/* Quick Actions & Recent Activity */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-md">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Zap className="w-6 h-6 text-whatsapp-green" />
                    Quick Actions
                  </h3>
                  <div className="grid grid-cols-2 gap-3">
                    <button className="p-4 bg-green-50 hover:bg-green-100 rounded-lg text-left transition">
                      <UserPlus className="w-5 h-5 text-green-600 mb-2" />
                      <p className="font-semibold text-sm">Add Member</p>
                    </button>
                    <button className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg text-left transition">
                      <MessageSquare className="w-5 h-5 text-blue-600 mb-2" />
                      <p className="font-semibold text-sm">Broadcast</p>
                    </button>
                    <button className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg text-left transition">
                      <Crown className="w-5 h-5 text-purple-600 mb-2" />
                      <p className="font-semibold text-sm">Promote User</p>
                    </button>
                    <button className="p-4 bg-yellow-50 hover:bg-yellow-100 rounded-lg text-left transition">
                      <Shield className="w-5 h-5 text-yellow-600 mb-2" />
                      <p className="font-semibold text-sm">Set Rules</p>
                    </button>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-md">
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <Clock className="w-6 h-6 text-whatsapp-green" />
                    Recent Activity
                  </h3>
                  <div className="space-y-3 max-h-64 overflow-y-auto">
                    {activities.slice(0, 5).map((activity) => (
                      <div key={activity.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        {getActivityIcon(activity.type)}
                        <div className="flex-1">
                          <p className="text-sm font-semibold">{activity.user}</p>
                          <p className="text-xs text-gray-500">{activity.details}</p>
                        </div>
                        <span className="text-xs text-gray-400">{activity.timestamp}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'members' && (
            <motion.div
              key="members"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  <Users className="w-7 h-7 text-whatsapp-green" />
                  Guild Members
                </h2>
                <button className="px-4 py-2 bg-whatsapp-green text-white rounded-lg hover:bg-whatsapp-light transition flex items-center gap-2">
                  <UserPlus className="w-5 h-5" />
                  Add Member
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-3 px-4">Member</th>
                      <th className="text-left py-3 px-4">Role</th>
                      <th className="text-left py-3 px-4">Join Date</th>
                      <th className="text-left py-3 px-4">Messages</th>
                      <th className="text-left py-3 px-4">Warnings</th>
                      <th className="text-left py-3 px-4">Status</th>
                      <th className="text-left py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {members.map((member) => (
                      <motion.tr
                        key={member.id}
                        whileHover={{ backgroundColor: '#f9fafb' }}
                        className="border-b border-gray-100"
                      >
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gradient-to-br from-whatsapp-green to-whatsapp-dark rounded-full flex items-center justify-center text-white font-bold">
                              {member.name.charAt(0)}
                            </div>
                            <span className="font-semibold">{member.name}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <span className={`flex items-center gap-1 ${getRoleColor(member.role)}`}>
                            {member.role === 'admin' && <Crown className="w-4 h-4" />}
                            {member.role === 'moderator' && <Shield className="w-4 h-4" />}
                            <span className="capitalize font-medium">{member.role}</span>
                          </span>
                        </td>
                        <td className="py-4 px-4 text-gray-600">{member.joinDate}</td>
                        <td className="py-4 px-4">
                          <span className="flex items-center gap-1">
                            <Award className="w-4 h-4 text-purple-500" />
                            {member.messageCount}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          {member.warnings > 0 ? (
                            <span className="flex items-center gap-1 text-red-600">
                              <AlertTriangle className="w-4 h-4" />
                              {member.warnings}
                            </span>
                          ) : (
                            <span className="text-gray-400">0</span>
                          )}
                        </td>
                        <td className="py-4 px-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(member.status)}`}>
                            {member.status}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex gap-2">
                            <button className="p-1 hover:bg-gray-200 rounded" title="Promote">
                              <Crown className="w-4 h-4 text-purple-600" />
                            </button>
                            <button className="p-1 hover:bg-gray-200 rounded" title="Warn">
                              <AlertTriangle className="w-4 h-4 text-yellow-600" />
                            </button>
                            <button className="p-1 hover:bg-gray-200 rounded" title="Ban">
                              <Ban className="w-4 h-4 text-red-600" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'rules' && (
            <motion.div
              key="rules"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Shield className="w-7 h-7 text-whatsapp-green" />
                Guild Rules & Auto-Moderation
              </h2>

              <div className="space-y-4">
                {rules.map((rule) => (
                  <motion.div
                    key={rule.id}
                    whileHover={{ scale: 1.02 }}
                    className={`p-4 rounded-lg border-2 transition ${
                      rule.enabled
                        ? 'border-whatsapp-green bg-green-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="font-bold text-lg flex items-center gap-2">
                          {rule.enabled && <CheckCircle className="w-5 h-5 text-green-600" />}
                          {rule.title}
                        </h3>
                        <p className="text-gray-600 text-sm mt-1">{rule.description}</p>
                      </div>
                      <button
                        onClick={() => toggleRule(rule.id)}
                        className={`ml-4 px-6 py-2 rounded-lg font-semibold transition ${
                          rule.enabled
                            ? 'bg-green-600 text-white hover:bg-green-700'
                            : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
                        }`}
                      >
                        {rule.enabled ? 'Enabled' : 'Disabled'}
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>💡 Pro Tip:</strong> Enable rules to automatically manage your guild. The AI agent will handle moderation tasks based on these settings.
                </p>
              </div>
            </motion.div>
          )}

          {activeTab === 'activity' && (
            <motion.div
              key="activity"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-white rounded-xl shadow-md p-6"
            >
              <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <Clock className="w-7 h-7 text-whatsapp-green" />
                Activity Log
              </h2>

              <div className="space-y-3">
                {activities.map((activity) => (
                  <motion.div
                    key={activity.id}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-center gap-4 p-4 bg-gray-50 hover:bg-gray-100 rounded-lg transition"
                  >
                    <div className="p-3 bg-white rounded-lg shadow-sm">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{activity.user}</p>
                      <p className="text-sm text-gray-600">{activity.details}</p>
                    </div>
                    <span className="text-sm text-gray-400 font-medium">{activity.timestamp}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 text-center text-gray-600">
        <p className="flex items-center justify-center gap-2">
          <MessageCircle className="w-5 h-5 text-whatsapp-green" />
          WhatsApp Guild Manager - AI-Powered Group Management
        </p>
        <p className="text-sm mt-2">Manage your WhatsApp groups like a pro guild master 🎮</p>
      </footer>
    </div>
  )
}
