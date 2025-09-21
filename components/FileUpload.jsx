'use client'

import { useState, useRef } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Upload, File, Image, Video, X, Check, AlertCircle, Download, Eye } from 'lucide-react'
import { toast } from 'sonner'

export function FileUpload({ onFileUpload, acceptedTypes = [], maxSize = 10 * 1024 * 1024, multiple = false }) {
  const [files, setFiles] = useState([])
  const [uploadProgress, setUploadProgress] = useState({})
  const [dragActive, setDragActive] = useState(false)
  const fileInputRef = useRef(null)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    const droppedFiles = Array.from(e.dataTransfer.files)
    processFiles(droppedFiles)
  }

  const handleFileSelect = (e) => {
    const selectedFiles = Array.from(e.target.files)
    processFiles(selectedFiles)
  }

  const processFiles = (newFiles) => {
    const validFiles = newFiles.filter(file => {
      // Check file size
      if (file.size > maxSize) {
        toast.error(`File ${file.name} is too large. Maximum size is ${formatFileSize(maxSize)}.`)
        return false
      }

      // Check file type if specified
      if (acceptedTypes.length > 0 && !acceptedTypes.some(type => file.type.startsWith(type))) {
        toast.error(`File type ${file.type} is not supported.`)
        return false
      }

      return true
    })

    const processedFiles = validFiles.map(file => ({
      id: Math.random().toString(36).substring(7),
      file,
      name: file.name,
      size: file.size,
      type: file.type,
      status: 'pending', // pending, uploading, success, error
      preview: null
    }))

    // Generate previews for images
    processedFiles.forEach(fileObj => {
      if (fileObj.type.startsWith('image/')) {
        const reader = new FileReader()
        reader.onload = (e) => {
          setFiles(prev => prev.map(f => 
            f.id === fileObj.id ? { ...f, preview: e.target.result } : f
          ))
        }
        reader.readAsDataURL(fileObj.file)
      }
    })

    if (multiple) {
      setFiles(prev => [...prev, ...processedFiles])
    } else {
      setFiles(processedFiles)
    }
  }

  const uploadFile = async (fileObj) => {
    setFiles(prev => prev.map(f => 
      f.id === fileObj.id ? { ...f, status: 'uploading' } : f
    ))

    try {
      // Simulate chunked upload with progress
      const chunkSize = 1024 * 1024 // 1MB chunks
      const totalChunks = Math.ceil(fileObj.file.size / chunkSize)
      
      for (let i = 0; i < totalChunks; i++) {
        const start = i * chunkSize
        const end = Math.min(start + chunkSize, fileObj.file.size)
        const chunk = fileObj.file.slice(start, end)
        
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 200))
        
        const progress = Math.round(((i + 1) / totalChunks) * 100)
        setUploadProgress(prev => ({ ...prev, [fileObj.id]: progress }))
      }

      // Simulate server processing
      await new Promise(resolve => setTimeout(resolve, 500))

      setFiles(prev => prev.map(f => 
        f.id === fileObj.id ? { 
          ...f, 
          status: 'success',
          url: `https://example.com/uploads/${f.name}` // Mock URL
        } : f
      ))

      if (onFileUpload) {
        onFileUpload({
          id: fileObj.id,
          name: fileObj.name,
          size: fileObj.size,
          type: fileObj.type,
          url: `https://example.com/uploads/${fileObj.name}`
        })
      }

      toast.success(`${fileObj.name} uploaded successfully!`)

    } catch (error) {
      setFiles(prev => prev.map(f => 
        f.id === fileObj.id ? { ...f, status: 'error' } : f
      ))
      toast.error(`Failed to upload ${fileObj.name}`)
    }
  }

  const removeFile = (fileId) => {
    setFiles(prev => prev.filter(f => f.id !== fileId))
    setUploadProgress(prev => {
      const newProgress = { ...prev }
      delete newProgress[fileId]
      return newProgress
    })
  }

  const uploadAllFiles = () => {
    files.filter(f => f.status === 'pending').forEach(uploadFile)
  }

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  const getFileIcon = (type) => {
    if (type.startsWith('image/')) return <Image className="w-5 h-5 text-blue-500" />
    if (type.startsWith('video/')) return <Video className="w-5 h-5 text-purple-500" />
    return <File className="w-5 h-5 text-gray-500" />
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-gray-100 text-gray-700'
      case 'uploading': return 'bg-blue-100 text-blue-700'
      case 'success': return 'bg-green-100 text-green-700'
      case 'error': return 'bg-red-100 text-red-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
        <CardContent className="p-6">
          <div
            className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
              dragActive 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-300 hover:border-gray-400 hover:bg-gray-50'
            }`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
          >
            <input
              ref={fileInputRef}
              type="file"
              multiple={multiple}
              accept={acceptedTypes.join(',')}
              onChange={handleFileSelect}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            
            <div className="space-y-4">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                <Upload className="w-8 h-8 text-white" />
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-gray-800">
                  Drop files here or click to browse
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {acceptedTypes.length > 0 && `Supported formats: ${acceptedTypes.join(', ')}`}
                  <br />
                  Maximum file size: {formatFileSize(maxSize)}
                </p>
              </div>
              
              <Button 
                variant="outline" 
                onClick={() => fileInputRef.current?.click()}
                className="transition-all duration-200 hover:bg-blue-50 hover:border-blue-300"
              >
                Select Files
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* File List */}
      {files.length > 0 && (
        <Card className="backdrop-blur-sm bg-white/90 border-0 shadow-xl">
          <CardHeader className="pb-4">
            <div className="flex justify-between items-center">
              <CardTitle className="text-lg">Selected Files ({files.length})</CardTitle>
              <div className="space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setFiles([])}
                  disabled={files.some(f => f.status === 'uploading')}
                >
                  Clear All
                </Button>
                <Button
                  size="sm"
                  onClick={uploadAllFiles}
                  disabled={!files.some(f => f.status === 'pending')}
                  className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  Upload All
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {files.map((fileObj) => (
              <div key={fileObj.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                {/* File Preview/Icon */}
                <div className="shrink-0">
                  {fileObj.preview ? (
                    <img 
                      src={fileObj.preview} 
                      alt={fileObj.name}
                      className="w-12 h-12 object-cover rounded"
                    />
                  ) : (
                    <div className="w-12 h-12 bg-gray-200 rounded flex items-center justify-center">
                      {getFileIcon(fileObj.type)}
                    </div>
                  )}
                </div>

                {/* File Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <p className="text-sm font-medium text-gray-800 truncate">
                      {fileObj.name}
                    </p>
                    <Badge variant="outline" className={getStatusColor(fileObj.status)}>
                      {fileObj.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-500">
                    {formatFileSize(fileObj.size)}
                  </p>

                  {/* Upload Progress */}
                  {fileObj.status === 'uploading' && (
                    <div className="mt-2">
                      <Progress value={uploadProgress[fileObj.id] || 0} className="h-1" />
                      <p className="text-xs text-gray-500 mt-1">
                        {uploadProgress[fileObj.id] || 0}% uploaded
                      </p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2">
                  {fileObj.status === 'pending' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => uploadFile(fileObj)}
                    >
                      Upload
                    </Button>
                  )}
                  
                  {fileObj.status === 'success' && (
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  )}

                  {fileObj.status === 'error' && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => uploadFile(fileObj)}
                      className="text-red-600 border-red-200 hover:bg-red-50"
                    >
                      Retry
                    </Button>
                  )}

                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFile(fileObj.id)}
                    disabled={fileObj.status === 'uploading'}
                    className="text-gray-400 hover:text-red-500"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

// Usage examples for different contexts
export function ProfileAvatarUpload({ onUpload }) {
  return (
    <FileUpload
      onFileUpload={onUpload}
      acceptedTypes={['image/']}
      maxSize={5 * 1024 * 1024} // 5MB
      multiple={false}
    />
  )
}

export function DocumentUpload({ onUpload }) {
  return (
    <FileUpload
      onFileUpload={onUpload}
      acceptedTypes={['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document']}
      maxSize={50 * 1024 * 1024} // 50MB
      multiple={true}
    />
  )
}

export function MediaUpload({ onUpload }) {
  return (
    <FileUpload
      onFileUpload={onUpload}
      acceptedTypes={['image/', 'video/']}
      maxSize={100 * 1024 * 1024} // 100MB
      multiple={true}
    />
  )
}