var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i4942 = root || request.c( 'UnityEngine.JointSpring' )
  var i4943 = data
  i4942.spring = i4943[0]
  i4942.damper = i4943[1]
  i4942.targetPosition = i4943[2]
  return i4942
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i4944 = root || request.c( 'UnityEngine.JointMotor' )
  var i4945 = data
  i4944.m_TargetVelocity = i4945[0]
  i4944.m_Force = i4945[1]
  i4944.m_FreeSpin = i4945[2]
  return i4944
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i4946 = root || request.c( 'UnityEngine.JointLimits' )
  var i4947 = data
  i4946.m_Min = i4947[0]
  i4946.m_Max = i4947[1]
  i4946.m_Bounciness = i4947[2]
  i4946.m_BounceMinVelocity = i4947[3]
  i4946.m_ContactDistance = i4947[4]
  i4946.minBounce = i4947[5]
  i4946.maxBounce = i4947[6]
  return i4946
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i4948 = root || request.c( 'UnityEngine.JointDrive' )
  var i4949 = data
  i4948.m_PositionSpring = i4949[0]
  i4948.m_PositionDamper = i4949[1]
  i4948.m_MaximumForce = i4949[2]
  i4948.m_UseAcceleration = i4949[3]
  return i4948
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i4950 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i4951 = data
  i4950.m_Spring = i4951[0]
  i4950.m_Damper = i4951[1]
  return i4950
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i4952 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i4953 = data
  i4952.m_Limit = i4953[0]
  i4952.m_Bounciness = i4953[1]
  i4952.m_ContactDistance = i4953[2]
  return i4952
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i4954 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i4955 = data
  i4954.m_ExtremumSlip = i4955[0]
  i4954.m_ExtremumValue = i4955[1]
  i4954.m_AsymptoteSlip = i4955[2]
  i4954.m_AsymptoteValue = i4955[3]
  i4954.m_Stiffness = i4955[4]
  return i4954
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i4956 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i4957 = data
  i4956.m_LowerAngle = i4957[0]
  i4956.m_UpperAngle = i4957[1]
  return i4956
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i4958 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i4959 = data
  i4958.m_MotorSpeed = i4959[0]
  i4958.m_MaximumMotorTorque = i4959[1]
  return i4958
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i4960 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i4961 = data
  i4960.m_DampingRatio = i4961[0]
  i4960.m_Frequency = i4961[1]
  i4960.m_Angle = i4961[2]
  return i4960
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i4962 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i4963 = data
  i4962.m_LowerTranslation = i4963[0]
  i4962.m_UpperTranslation = i4963[1]
  return i4962
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i4964 = root || new pc.UnityMaterial()
  var i4965 = data
  i4964.name = i4965[0]
  request.r(i4965[1], i4965[2], 0, i4964, 'shader')
  i4964.renderQueue = i4965[3]
  i4964.enableInstancing = !!i4965[4]
  var i4967 = i4965[5]
  var i4966 = []
  for(var i = 0; i < i4967.length; i += 1) {
    i4966.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i4967[i + 0]) );
  }
  i4964.floatParameters = i4966
  var i4969 = i4965[6]
  var i4968 = []
  for(var i = 0; i < i4969.length; i += 1) {
    i4968.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i4969[i + 0]) );
  }
  i4964.colorParameters = i4968
  var i4971 = i4965[7]
  var i4970 = []
  for(var i = 0; i < i4971.length; i += 1) {
    i4970.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i4971[i + 0]) );
  }
  i4964.vectorParameters = i4970
  var i4973 = i4965[8]
  var i4972 = []
  for(var i = 0; i < i4973.length; i += 1) {
    i4972.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i4973[i + 0]) );
  }
  i4964.textureParameters = i4972
  var i4975 = i4965[9]
  var i4974 = []
  for(var i = 0; i < i4975.length; i += 1) {
    i4974.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i4975[i + 0]) );
  }
  i4964.materialFlags = i4974
  return i4964
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i4978 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i4979 = data
  i4978.name = i4979[0]
  i4978.value = i4979[1]
  return i4978
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i4982 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i4983 = data
  i4982.name = i4983[0]
  i4982.value = new pc.Color(i4983[1], i4983[2], i4983[3], i4983[4])
  return i4982
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i4986 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i4987 = data
  i4986.name = i4987[0]
  i4986.value = new pc.Vec4( i4987[1], i4987[2], i4987[3], i4987[4] )
  return i4986
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i4990 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i4991 = data
  i4990.name = i4991[0]
  request.r(i4991[1], i4991[2], 0, i4990, 'value')
  return i4990
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i4994 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i4995 = data
  i4994.name = i4995[0]
  i4994.enabled = !!i4995[1]
  return i4994
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i4996 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i4997 = data
  i4996.name = i4997[0]
  i4996.width = i4997[1]
  i4996.height = i4997[2]
  i4996.mipmapCount = i4997[3]
  i4996.anisoLevel = i4997[4]
  i4996.filterMode = i4997[5]
  i4996.hdr = !!i4997[6]
  i4996.format = i4997[7]
  i4996.wrapMode = i4997[8]
  i4996.alphaIsTransparency = !!i4997[9]
  i4996.alphaSource = i4997[10]
  i4996.graphicsFormat = i4997[11]
  i4996.sRGBTexture = !!i4997[12]
  i4996.desiredColorSpace = i4997[13]
  i4996.wrapU = i4997[14]
  i4996.wrapV = i4997[15]
  return i4996
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i4998 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i4999 = data
  i4998.name = i4999[0]
  i4998.halfPrecision = !!i4999[1]
  i4998.useSimplification = !!i4999[2]
  i4998.useUInt32IndexFormat = !!i4999[3]
  i4998.vertexCount = i4999[4]
  i4998.aabb = i4999[5]
  var i5001 = i4999[6]
  var i5000 = []
  for(var i = 0; i < i5001.length; i += 1) {
    i5000.push( !!i5001[i + 0] );
  }
  i4998.streams = i5000
  i4998.vertices = i4999[7]
  var i5003 = i4999[8]
  var i5002 = []
  for(var i = 0; i < i5003.length; i += 1) {
    i5002.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i5003[i + 0]) );
  }
  i4998.subMeshes = i5002
  var i5005 = i4999[9]
  var i5004 = []
  for(var i = 0; i < i5005.length; i += 16) {
    i5004.push( new pc.Mat4().setData(i5005[i + 0], i5005[i + 1], i5005[i + 2], i5005[i + 3],  i5005[i + 4], i5005[i + 5], i5005[i + 6], i5005[i + 7],  i5005[i + 8], i5005[i + 9], i5005[i + 10], i5005[i + 11],  i5005[i + 12], i5005[i + 13], i5005[i + 14], i5005[i + 15]) );
  }
  i4998.bindposes = i5004
  var i5007 = i4999[10]
  var i5006 = []
  for(var i = 0; i < i5007.length; i += 1) {
    i5006.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i5007[i + 0]) );
  }
  i4998.blendShapes = i5006
  return i4998
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i5012 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i5013 = data
  i5012.triangles = i5013[0]
  return i5012
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i5018 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i5019 = data
  i5018.name = i5019[0]
  var i5021 = i5019[1]
  var i5020 = []
  for(var i = 0; i < i5021.length; i += 1) {
    i5020.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i5021[i + 0]) );
  }
  i5018.frames = i5020
  return i5018
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i5022 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i5023 = data
  i5022.position = new pc.Vec3( i5023[0], i5023[1], i5023[2] )
  i5022.scale = new pc.Vec3( i5023[3], i5023[4], i5023[5] )
  i5022.rotation = new pc.Quat(i5023[6], i5023[7], i5023[8], i5023[9])
  return i5022
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i5024 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i5025 = data
  i5024.color = new pc.Color(i5025[0], i5025[1], i5025[2], i5025[3])
  request.r(i5025[4], i5025[5], 0, i5024, 'sprite')
  i5024.flipX = !!i5025[6]
  i5024.flipY = !!i5025[7]
  i5024.drawMode = i5025[8]
  i5024.size = new pc.Vec2( i5025[9], i5025[10] )
  i5024.tileMode = i5025[11]
  i5024.adaptiveModeThreshold = i5025[12]
  i5024.maskInteraction = i5025[13]
  i5024.spriteSortPoint = i5025[14]
  i5024.enabled = !!i5025[15]
  request.r(i5025[16], i5025[17], 0, i5024, 'sharedMaterial')
  var i5027 = i5025[18]
  var i5026 = []
  for(var i = 0; i < i5027.length; i += 2) {
  request.r(i5027[i + 0], i5027[i + 1], 2, i5026, '')
  }
  i5024.sharedMaterials = i5026
  i5024.receiveShadows = !!i5025[19]
  i5024.shadowCastingMode = i5025[20]
  i5024.sortingLayerID = i5025[21]
  i5024.sortingOrder = i5025[22]
  i5024.lightmapIndex = i5025[23]
  i5024.lightmapSceneIndex = i5025[24]
  i5024.lightmapScaleOffset = new pc.Vec4( i5025[25], i5025[26], i5025[27], i5025[28] )
  i5024.lightProbeUsage = i5025[29]
  i5024.reflectionProbeUsage = i5025[30]
  return i5024
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i5030 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i5031 = data
  i5030.name = i5031[0]
  i5030.tagId = i5031[1]
  i5030.enabled = !!i5031[2]
  i5030.isStatic = !!i5031[3]
  i5030.layer = i5031[4]
  return i5030
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Cubemap"] = function (request, data, root) {
  var i5032 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Cubemap' )
  var i5033 = data
  i5032.name = i5033[0]
  i5032.atlasId = i5033[1]
  i5032.mipmapCount = i5033[2]
  i5032.hdr = !!i5033[3]
  i5032.size = i5033[4]
  i5032.anisoLevel = i5033[5]
  i5032.filterMode = i5033[6]
  var i5035 = i5033[7]
  var i5034 = []
  for(var i = 0; i < i5035.length; i += 4) {
    i5034.push( UnityEngine.Rect.MinMaxRect(i5035[i + 0], i5035[i + 1], i5035[i + 2], i5035[i + 3]) );
  }
  i5032.rects = i5034
  i5032.wrapU = i5033[8]
  i5032.wrapV = i5033[9]
  return i5032
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i5038 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i5039 = data
  i5038.name = i5039[0]
  i5038.index = i5039[1]
  i5038.startup = !!i5039[2]
  return i5038
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i5040 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i5041 = data
  i5040.aspect = i5041[0]
  i5040.orthographic = !!i5041[1]
  i5040.orthographicSize = i5041[2]
  i5040.backgroundColor = new pc.Color(i5041[3], i5041[4], i5041[5], i5041[6])
  i5040.nearClipPlane = i5041[7]
  i5040.farClipPlane = i5041[8]
  i5040.fieldOfView = i5041[9]
  i5040.depth = i5041[10]
  i5040.clearFlags = i5041[11]
  i5040.cullingMask = i5041[12]
  i5040.rect = i5041[13]
  request.r(i5041[14], i5041[15], 0, i5040, 'targetTexture')
  i5040.usePhysicalProperties = !!i5041[16]
  i5040.focalLength = i5041[17]
  i5040.sensorSize = new pc.Vec2( i5041[18], i5041[19] )
  i5040.lensShift = new pc.Vec2( i5041[20], i5041[21] )
  i5040.gateFit = i5041[22]
  i5040.commandBufferCount = i5041[23]
  i5040.cameraType = i5041[24]
  i5040.enabled = !!i5041[25]
  return i5040
}

Deserializers["UnityEngine.Rendering.Universal.UniversalAdditionalCameraData"] = function (request, data, root) {
  var i5042 = root || request.c( 'UnityEngine.Rendering.Universal.UniversalAdditionalCameraData' )
  var i5043 = data
  i5042.m_RenderShadows = !!i5043[0]
  i5042.m_RequiresDepthTextureOption = i5043[1]
  i5042.m_RequiresOpaqueTextureOption = i5043[2]
  i5042.m_CameraType = i5043[3]
  var i5045 = i5043[4]
  var i5044 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Camera')))
  for(var i = 0; i < i5045.length; i += 2) {
  request.r(i5045[i + 0], i5045[i + 1], 1, i5044, '')
  }
  i5042.m_Cameras = i5044
  i5042.m_RendererIndex = i5043[5]
  i5042.m_VolumeLayerMask = UnityEngine.LayerMask.FromIntegerValue( i5043[6] )
  request.r(i5043[7], i5043[8], 0, i5042, 'm_VolumeTrigger')
  i5042.m_VolumeFrameworkUpdateModeOption = i5043[9]
  i5042.m_RenderPostProcessing = !!i5043[10]
  i5042.m_Antialiasing = i5043[11]
  i5042.m_AntialiasingQuality = i5043[12]
  i5042.m_StopNaN = !!i5043[13]
  i5042.m_Dithering = !!i5043[14]
  i5042.m_ClearDepth = !!i5043[15]
  i5042.m_AllowXRRendering = !!i5043[16]
  i5042.m_AllowHDROutput = !!i5043[17]
  i5042.m_UseScreenCoordOverride = !!i5043[18]
  i5042.m_ScreenSizeOverride = new pc.Vec4( i5043[19], i5043[20], i5043[21], i5043[22] )
  i5042.m_ScreenCoordScaleBias = new pc.Vec4( i5043[23], i5043[24], i5043[25], i5043[26] )
  i5042.m_RequiresDepthTexture = !!i5043[27]
  i5042.m_RequiresColorTexture = !!i5043[28]
  i5042.m_Version = i5043[29]
  i5042.m_TaaSettings = request.d('UnityEngine.Rendering.Universal.TemporalAA+Settings', i5043[30], i5042.m_TaaSettings)
  return i5042
}

Deserializers["UnityEngine.Rendering.Universal.TemporalAA+Settings"] = function (request, data, root) {
  var i5048 = root || request.c( 'UnityEngine.Rendering.Universal.TemporalAA+Settings' )
  var i5049 = data
  i5048.quality = i5049[0]
  i5048.frameInfluence = i5049[1]
  i5048.jitterScale = i5049[2]
  i5048.mipBias = i5049[3]
  i5048.varianceClampScale = i5049[4]
  i5048.contrastAdaptiveSharpening = i5049[5]
  return i5048
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i5050 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i5051 = data
  i5050.type = i5051[0]
  i5050.color = new pc.Color(i5051[1], i5051[2], i5051[3], i5051[4])
  i5050.cullingMask = i5051[5]
  i5050.intensity = i5051[6]
  i5050.range = i5051[7]
  i5050.spotAngle = i5051[8]
  i5050.shadows = i5051[9]
  i5050.shadowNormalBias = i5051[10]
  i5050.shadowBias = i5051[11]
  i5050.shadowStrength = i5051[12]
  i5050.shadowResolution = i5051[13]
  i5050.lightmapBakeType = i5051[14]
  i5050.renderMode = i5051[15]
  request.r(i5051[16], i5051[17], 0, i5050, 'cookie')
  i5050.cookieSize = i5051[18]
  i5050.shadowNearPlane = i5051[19]
  i5050.occlusionMaskChannel = i5051[20]
  i5050.isBaked = !!i5051[21]
  i5050.mixedLightingMode = i5051[22]
  i5050.enabled = !!i5051[23]
  return i5050
}

Deserializers["UnityEngine.Rendering.Universal.UniversalAdditionalLightData"] = function (request, data, root) {
  var i5052 = root || request.c( 'UnityEngine.Rendering.Universal.UniversalAdditionalLightData' )
  var i5053 = data
  i5052.m_Version = i5053[0]
  i5052.m_UsePipelineSettings = !!i5053[1]
  i5052.m_AdditionalLightsShadowResolutionTier = i5053[2]
  i5052.m_LightLayerMask = i5053[3]
  i5052.m_RenderingLayers = i5053[4]
  i5052.m_CustomShadowLayers = !!i5053[5]
  i5052.m_ShadowLayerMask = i5053[6]
  i5052.m_ShadowRenderingLayers = i5053[7]
  i5052.m_LightCookieSize = new pc.Vec2( i5053[8], i5053[9] )
  i5052.m_LightCookieOffset = new pc.Vec2( i5053[10], i5053[11] )
  i5052.m_SoftShadowQuality = i5053[12]
  return i5052
}

Deserializers["UnityEngine.Rendering.Volume"] = function (request, data, root) {
  var i5054 = root || request.c( 'UnityEngine.Rendering.Volume' )
  var i5055 = data
  i5054.priority = i5055[0]
  i5054.blendDistance = i5055[1]
  i5054.weight = i5055[2]
  request.r(i5055[3], i5055[4], 0, i5054, 'sharedProfile')
  i5054.m_IsGlobal = !!i5055[5]
  return i5054
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i5056 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i5057 = data
  request.r(i5057[0], i5057[1], 0, i5056, 'animatorController')
  request.r(i5057[2], i5057[3], 0, i5056, 'avatar')
  i5056.updateMode = i5057[4]
  i5056.hasTransformHierarchy = !!i5057[5]
  i5056.applyRootMotion = !!i5057[6]
  var i5059 = i5057[7]
  var i5058 = []
  for(var i = 0; i < i5059.length; i += 2) {
  request.r(i5059[i + 0], i5059[i + 1], 2, i5058, '')
  }
  i5056.humanBones = i5058
  i5056.enabled = !!i5057[8]
  return i5056
}

Deserializers["InterestObj"] = function (request, data, root) {
  var i5062 = root || request.c( 'InterestObj' )
  var i5063 = data
  i5062.OnSelected = request.d('UnityEngine.Events.UnityEvent`1[[InterestObj, Assembly-CSharp, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null]]', i5063[0], i5062.OnSelected)
  var i5065 = i5063[1]
  var i5064 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i5065.length; i += 2) {
  request.r(i5065[i + 0], i5065[i + 1], 1, i5064, '')
  }
  i5062.Waypoints = i5064
  return i5062
}

Deserializers["UnityEngine.Events.UnityEvent`1[[InterestObj, Assembly-CSharp, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null]]"] = function (request, data, root) {
  var i5066 = root || new (UnityEngine.Events.UnityEvent$1( Bridge.ns( 'InterestObj' ) ))
  var i5067 = data
  i5066.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i5067[0], i5066.m_PersistentCalls)
  return i5066
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i5068 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i5069 = data
  var i5071 = i5069[0]
  var i5070 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i5071.length; i += 1) {
    i5070.add(request.d('UnityEngine.Events.PersistentCall', i5071[i + 0]));
  }
  i5068.m_Calls = i5070
  return i5068
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i5074 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i5075 = data
  request.r(i5075[0], i5075[1], 0, i5074, 'm_Target')
  i5074.m_TargetAssemblyTypeName = i5075[2]
  i5074.m_MethodName = i5075[3]
  i5074.m_Mode = i5075[4]
  i5074.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i5075[5], i5074.m_Arguments)
  i5074.m_CallState = i5075[6]
  return i5074
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i5078 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i5079 = data
  i5078.center = new pc.Vec3( i5079[0], i5079[1], i5079[2] )
  i5078.size = new pc.Vec3( i5079[3], i5079[4], i5079[5] )
  i5078.enabled = !!i5079[6]
  i5078.isTrigger = !!i5079[7]
  request.r(i5079[8], i5079[9], 0, i5078, 'material')
  return i5078
}

Deserializers["Chest"] = function (request, data, root) {
  var i5080 = root || request.c( 'Chest' )
  var i5081 = data
  i5080.HP = i5081[0]
  request.r(i5081[1], i5081[2], 0, i5080, 'HPText')
  request.r(i5081[3], i5081[4], 0, i5080, 'VFX')
  request.r(i5081[5], i5081[6], 0, i5080, 'interestObj')
  request.r(i5081[7], i5081[8], 0, i5080, 'source')
  var i5083 = i5081[9]
  var i5082 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioClip')))
  for(var i = 0; i < i5083.length; i += 2) {
  request.r(i5083[i + 0], i5083[i + 1], 1, i5082, '')
  }
  i5080.clips = i5082
  return i5080
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i5086 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i5087 = data
  request.r(i5087[0], i5087[1], 0, i5086, 'clip')
  request.r(i5087[2], i5087[3], 0, i5086, 'outputAudioMixerGroup')
  i5086.playOnAwake = !!i5087[4]
  i5086.loop = !!i5087[5]
  i5086.time = i5087[6]
  i5086.volume = i5087[7]
  i5086.pitch = i5087[8]
  i5086.enabled = !!i5087[9]
  return i5086
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i5088 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i5089 = data
  request.r(i5089[0], i5089[1], 0, i5088, 'sharedMesh')
  var i5091 = i5089[2]
  var i5090 = []
  for(var i = 0; i < i5091.length; i += 2) {
  request.r(i5091[i + 0], i5091[i + 1], 2, i5090, '')
  }
  i5088.bones = i5090
  i5088.updateWhenOffscreen = !!i5089[3]
  i5088.localBounds = i5089[4]
  request.r(i5089[5], i5089[6], 0, i5088, 'rootBone')
  var i5093 = i5089[7]
  var i5092 = []
  for(var i = 0; i < i5093.length; i += 1) {
    i5092.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i5093[i + 0]) );
  }
  i5088.blendShapesWeights = i5092
  i5088.enabled = !!i5089[8]
  request.r(i5089[9], i5089[10], 0, i5088, 'sharedMaterial')
  var i5095 = i5089[11]
  var i5094 = []
  for(var i = 0; i < i5095.length; i += 2) {
  request.r(i5095[i + 0], i5095[i + 1], 2, i5094, '')
  }
  i5088.sharedMaterials = i5094
  i5088.receiveShadows = !!i5089[12]
  i5088.shadowCastingMode = i5089[13]
  i5088.sortingLayerID = i5089[14]
  i5088.sortingOrder = i5089[15]
  i5088.lightmapIndex = i5089[16]
  i5088.lightmapSceneIndex = i5089[17]
  i5088.lightmapScaleOffset = new pc.Vec4( i5089[18], i5089[19], i5089[20], i5089[21] )
  i5088.lightProbeUsage = i5089[22]
  i5088.reflectionProbeUsage = i5089[23]
  return i5088
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i5098 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i5099 = data
  i5098.weight = i5099[0]
  return i5098
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i5100 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i5101 = data
  i5100.pivot = new pc.Vec2( i5101[0], i5101[1] )
  i5100.anchorMin = new pc.Vec2( i5101[2], i5101[3] )
  i5100.anchorMax = new pc.Vec2( i5101[4], i5101[5] )
  i5100.sizeDelta = new pc.Vec2( i5101[6], i5101[7] )
  i5100.anchoredPosition3D = new pc.Vec3( i5101[8], i5101[9], i5101[10] )
  i5100.rotation = new pc.Quat(i5101[11], i5101[12], i5101[13], i5101[14])
  i5100.scale = new pc.Vec3( i5101[15], i5101[16], i5101[17] )
  return i5100
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i5102 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i5103 = data
  request.r(i5103[0], i5103[1], 0, i5102, 'additionalVertexStreams')
  i5102.enabled = !!i5103[2]
  request.r(i5103[3], i5103[4], 0, i5102, 'sharedMaterial')
  var i5105 = i5103[5]
  var i5104 = []
  for(var i = 0; i < i5105.length; i += 2) {
  request.r(i5105[i + 0], i5105[i + 1], 2, i5104, '')
  }
  i5102.sharedMaterials = i5104
  i5102.receiveShadows = !!i5103[6]
  i5102.shadowCastingMode = i5103[7]
  i5102.sortingLayerID = i5103[8]
  i5102.sortingOrder = i5103[9]
  i5102.lightmapIndex = i5103[10]
  i5102.lightmapSceneIndex = i5103[11]
  i5102.lightmapScaleOffset = new pc.Vec4( i5103[12], i5103[13], i5103[14], i5103[15] )
  i5102.lightProbeUsage = i5103[16]
  i5102.reflectionProbeUsage = i5103[17]
  return i5102
}

Deserializers["TMPro.TextMeshPro"] = function (request, data, root) {
  var i5106 = root || request.c( 'TMPro.TextMeshPro' )
  var i5107 = data
  i5106._SortingLayer = i5107[0]
  i5106._SortingLayerID = i5107[1]
  i5106._SortingOrder = i5107[2]
  i5106.m_hasFontAssetChanged = !!i5107[3]
  request.r(i5107[4], i5107[5], 0, i5106, 'm_renderer')
  i5106.m_maskType = i5107[6]
  i5106.m_text = i5107[7]
  i5106.m_isRightToLeft = !!i5107[8]
  request.r(i5107[9], i5107[10], 0, i5106, 'm_fontAsset')
  request.r(i5107[11], i5107[12], 0, i5106, 'm_sharedMaterial')
  var i5109 = i5107[13]
  var i5108 = []
  for(var i = 0; i < i5109.length; i += 2) {
  request.r(i5109[i + 0], i5109[i + 1], 2, i5108, '')
  }
  i5106.m_fontSharedMaterials = i5108
  request.r(i5107[14], i5107[15], 0, i5106, 'm_fontMaterial')
  var i5111 = i5107[16]
  var i5110 = []
  for(var i = 0; i < i5111.length; i += 2) {
  request.r(i5111[i + 0], i5111[i + 1], 2, i5110, '')
  }
  i5106.m_fontMaterials = i5110
  i5106.m_fontColor32 = UnityEngine.Color32.ConstructColor(i5107[17], i5107[18], i5107[19], i5107[20])
  i5106.m_fontColor = new pc.Color(i5107[21], i5107[22], i5107[23], i5107[24])
  i5106.m_enableVertexGradient = !!i5107[25]
  i5106.m_colorMode = i5107[26]
  i5106.m_fontColorGradient = request.d('TMPro.VertexGradient', i5107[27], i5106.m_fontColorGradient)
  request.r(i5107[28], i5107[29], 0, i5106, 'm_fontColorGradientPreset')
  request.r(i5107[30], i5107[31], 0, i5106, 'm_spriteAsset')
  i5106.m_tintAllSprites = !!i5107[32]
  request.r(i5107[33], i5107[34], 0, i5106, 'm_StyleSheet')
  i5106.m_TextStyleHashCode = i5107[35]
  i5106.m_overrideHtmlColors = !!i5107[36]
  i5106.m_faceColor = UnityEngine.Color32.ConstructColor(i5107[37], i5107[38], i5107[39], i5107[40])
  i5106.m_fontSize = i5107[41]
  i5106.m_fontSizeBase = i5107[42]
  i5106.m_fontWeight = i5107[43]
  i5106.m_enableAutoSizing = !!i5107[44]
  i5106.m_fontSizeMin = i5107[45]
  i5106.m_fontSizeMax = i5107[46]
  i5106.m_fontStyle = i5107[47]
  i5106.m_HorizontalAlignment = i5107[48]
  i5106.m_VerticalAlignment = i5107[49]
  i5106.m_textAlignment = i5107[50]
  i5106.m_characterSpacing = i5107[51]
  i5106.m_wordSpacing = i5107[52]
  i5106.m_lineSpacing = i5107[53]
  i5106.m_lineSpacingMax = i5107[54]
  i5106.m_paragraphSpacing = i5107[55]
  i5106.m_charWidthMaxAdj = i5107[56]
  i5106.m_enableWordWrapping = !!i5107[57]
  i5106.m_wordWrappingRatios = i5107[58]
  i5106.m_overflowMode = i5107[59]
  request.r(i5107[60], i5107[61], 0, i5106, 'm_linkedTextComponent')
  request.r(i5107[62], i5107[63], 0, i5106, 'parentLinkedComponent')
  i5106.m_enableKerning = !!i5107[64]
  i5106.m_enableExtraPadding = !!i5107[65]
  i5106.checkPaddingRequired = !!i5107[66]
  i5106.m_isRichText = !!i5107[67]
  i5106.m_parseCtrlCharacters = !!i5107[68]
  i5106.m_isOrthographic = !!i5107[69]
  i5106.m_isCullingEnabled = !!i5107[70]
  i5106.m_horizontalMapping = i5107[71]
  i5106.m_verticalMapping = i5107[72]
  i5106.m_uvLineOffset = i5107[73]
  i5106.m_geometrySortingOrder = i5107[74]
  i5106.m_IsTextObjectScaleStatic = !!i5107[75]
  i5106.m_VertexBufferAutoSizeReduction = !!i5107[76]
  i5106.m_useMaxVisibleDescender = !!i5107[77]
  i5106.m_pageToDisplay = i5107[78]
  i5106.m_margin = new pc.Vec4( i5107[79], i5107[80], i5107[81], i5107[82] )
  i5106.m_isUsingLegacyAnimationComponent = !!i5107[83]
  i5106.m_isVolumetricText = !!i5107[84]
  request.r(i5107[85], i5107[86], 0, i5106, 'm_Material')
  i5106.m_Maskable = !!i5107[87]
  i5106.m_Color = new pc.Color(i5107[88], i5107[89], i5107[90], i5107[91])
  i5106.m_RaycastTarget = !!i5107[92]
  i5106.m_RaycastPadding = new pc.Vec4( i5107[93], i5107[94], i5107[95], i5107[96] )
  return i5106
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i5112 = root || request.c( 'TMPro.VertexGradient' )
  var i5113 = data
  i5112.topLeft = new pc.Color(i5113[0], i5113[1], i5113[2], i5113[3])
  i5112.topRight = new pc.Color(i5113[4], i5113[5], i5113[6], i5113[7])
  i5112.bottomLeft = new pc.Color(i5113[8], i5113[9], i5113[10], i5113[11])
  i5112.bottomRight = new pc.Color(i5113[12], i5113[13], i5113[14], i5113[15])
  return i5112
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i5114 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i5115 = data
  request.r(i5115[0], i5115[1], 0, i5114, 'sharedMesh')
  return i5114
}

Deserializers["FishAnimations"] = function (request, data, root) {
  var i5116 = root || request.c( 'FishAnimations' )
  var i5117 = data
  var i5119 = i5117[0]
  var i5118 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Animator')))
  for(var i = 0; i < i5119.length; i += 2) {
  request.r(i5119[i + 0], i5119[i + 1], 1, i5118, '')
  }
  i5116.animators = i5118
  var i5121 = i5117[1]
  var i5120 = new (System.Collections.Generic.List$1(Bridge.ns('System.String')))
  for(var i = 0; i < i5121.length; i += 1) {
    i5120.add(i5121[i + 0]);
  }
  i5116.animNames = i5120
  return i5116
}

Deserializers["CtaObject"] = function (request, data, root) {
  var i5126 = root || request.c( 'CtaObject' )
  var i5127 = data
  return i5126
}

Deserializers["BezierPathDrawer"] = function (request, data, root) {
  var i5128 = root || request.c( 'BezierPathDrawer' )
  var i5129 = data
  request.r(i5129[0], i5129[1], 0, i5128, 'PointPrefab')
  request.r(i5129[2], i5129[3], 0, i5128, 'StepsParent')
  i5128.Spacing = i5129[4]
  i5128.FadeInDuration = i5129[5]
  i5128.FadeOutDuration = i5129[6]
  i5128.CascadeDelay = i5129[7]
  return i5128
}

Deserializers["Player"] = function (request, data, root) {
  var i5130 = root || request.c( 'Player' )
  var i5131 = data
  i5130.Speed = i5131[0]
  i5130.InteractionRadius = i5131[1]
  i5130.canInteraction = !!i5131[2]
  i5130.HP = i5131[3]
  request.r(i5131[4], i5131[5], 0, i5130, 'HPText')
  request.r(i5131[6], i5131[7], 0, i5130, 'VFX')
  request.r(i5131[8], i5131[9], 0, i5130, 'interestObj')
  request.r(i5131[10], i5131[11], 0, i5130, 'source')
  var i5133 = i5131[12]
  var i5132 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioClip')))
  for(var i = 0; i < i5133.length; i += 2) {
  request.r(i5133[i + 0], i5133[i + 1], 1, i5132, '')
  }
  i5130.clips = i5132
  i5130.OnEndInteraction = request.d('UnityEngine.Events.UnityEvent', i5131[13], i5130.OnEndInteraction)
  request.r(i5131[14], i5131[15], 0, i5130, 'mainUI')
  request.r(i5131[16], i5131[17], 0, i5130, 'animator')
  return i5130
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i5134 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i5135 = data
  i5134.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i5135[0], i5134.m_PersistentCalls)
  return i5134
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody"] = function (request, data, root) {
  var i5136 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody' )
  var i5137 = data
  i5136.mass = i5137[0]
  i5136.drag = i5137[1]
  i5136.angularDrag = i5137[2]
  i5136.useGravity = !!i5137[3]
  i5136.isKinematic = !!i5137[4]
  i5136.constraints = i5137[5]
  i5136.maxAngularVelocity = i5137[6]
  i5136.collisionDetectionMode = i5137[7]
  i5136.interpolation = i5137[8]
  return i5136
}

Deserializers["Enemy"] = function (request, data, root) {
  var i5138 = root || request.c( 'Enemy' )
  var i5139 = data
  i5138.HP = i5139[0]
  request.r(i5139[1], i5139[2], 0, i5138, 'HPText')
  request.r(i5139[3], i5139[4], 0, i5138, 'VFX')
  request.r(i5139[5], i5139[6], 0, i5138, 'interestObj')
  request.r(i5139[7], i5139[8], 0, i5138, 'source')
  var i5141 = i5139[9]
  var i5140 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioClip')))
  for(var i = 0; i < i5141.length; i += 2) {
  request.r(i5141[i + 0], i5141[i + 1], 1, i5140, '')
  }
  i5138.clips = i5140
  request.r(i5139[10], i5139[11], 0, i5138, 'animator')
  return i5138
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i5142 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i5143 = data
  request.r(i5143[0], i5143[1], 0, i5142, 'm_ObjectArgument')
  i5142.m_ObjectArgumentAssemblyTypeName = i5143[2]
  i5142.m_IntArgument = i5143[3]
  i5142.m_FloatArgument = i5143[4]
  i5142.m_StringArgument = i5143[5]
  i5142.m_BoolArgument = !!i5143[6]
  return i5142
}

Deserializers["WayPoinChanger"] = function (request, data, root) {
  var i5144 = root || request.c( 'WayPoinChanger' )
  var i5145 = data
  request.r(i5145[0], i5145[1], 0, i5144, 'tranform')
  request.r(i5145[2], i5145[3], 0, i5144, 'targetTransform')
  return i5144
}

Deserializers["BootStrap"] = function (request, data, root) {
  var i5146 = root || request.c( 'BootStrap' )
  var i5147 = data
  return i5146
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i5148 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i5149 = data
  i5148.planeDistance = i5149[0]
  i5148.referencePixelsPerUnit = i5149[1]
  i5148.isFallbackOverlay = !!i5149[2]
  i5148.renderMode = i5149[3]
  i5148.renderOrder = i5149[4]
  i5148.sortingLayerName = i5149[5]
  i5148.sortingOrder = i5149[6]
  i5148.scaleFactor = i5149[7]
  request.r(i5149[8], i5149[9], 0, i5148, 'worldCamera')
  i5148.overrideSorting = !!i5149[10]
  i5148.pixelPerfect = !!i5149[11]
  i5148.targetDisplay = i5149[12]
  i5148.overridePixelPerfect = !!i5149[13]
  i5148.enabled = !!i5149[14]
  return i5148
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i5150 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i5151 = data
  i5150.m_UiScaleMode = i5151[0]
  i5150.m_ReferencePixelsPerUnit = i5151[1]
  i5150.m_ScaleFactor = i5151[2]
  i5150.m_ReferenceResolution = new pc.Vec2( i5151[3], i5151[4] )
  i5150.m_ScreenMatchMode = i5151[5]
  i5150.m_MatchWidthOrHeight = i5151[6]
  i5150.m_PhysicalUnit = i5151[7]
  i5150.m_FallbackScreenDPI = i5151[8]
  i5150.m_DefaultSpriteDPI = i5151[9]
  i5150.m_DynamicPixelsPerUnit = i5151[10]
  i5150.m_PresetInfoIsWorld = !!i5151[11]
  return i5150
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i5152 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i5153 = data
  i5152.m_IgnoreReversedGraphics = !!i5153[0]
  i5152.m_BlockingObjects = i5153[1]
  i5152.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i5153[2] )
  return i5152
}

Deserializers["MainUI"] = function (request, data, root) {
  var i5154 = root || request.c( 'MainUI' )
  var i5155 = data
  request.r(i5155[0], i5155[1], 0, i5154, 'panel')
  request.r(i5155[2], i5155[3], 0, i5154, 'button')
  request.r(i5155[4], i5155[5], 0, i5154, 'source')
  return i5154
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i5156 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i5157 = data
  i5156.cullTransparentMesh = !!i5157[0]
  return i5156
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i5158 = root || request.c( 'UnityEngine.UI.Image' )
  var i5159 = data
  request.r(i5159[0], i5159[1], 0, i5158, 'm_Sprite')
  i5158.m_Type = i5159[2]
  i5158.m_PreserveAspect = !!i5159[3]
  i5158.m_FillCenter = !!i5159[4]
  i5158.m_FillMethod = i5159[5]
  i5158.m_FillAmount = i5159[6]
  i5158.m_FillClockwise = !!i5159[7]
  i5158.m_FillOrigin = i5159[8]
  i5158.m_UseSpriteMesh = !!i5159[9]
  i5158.m_PixelsPerUnitMultiplier = i5159[10]
  request.r(i5159[11], i5159[12], 0, i5158, 'm_Material')
  i5158.m_Maskable = !!i5159[13]
  i5158.m_Color = new pc.Color(i5159[14], i5159[15], i5159[16], i5159[17])
  i5158.m_RaycastTarget = !!i5159[18]
  i5158.m_RaycastPadding = new pc.Vec4( i5159[19], i5159[20], i5159[21], i5159[22] )
  return i5158
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i5160 = root || request.c( 'UnityEngine.UI.Button' )
  var i5161 = data
  i5160.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i5161[0], i5160.m_OnClick)
  i5160.m_Navigation = request.d('UnityEngine.UI.Navigation', i5161[1], i5160.m_Navigation)
  i5160.m_Transition = i5161[2]
  i5160.m_Colors = request.d('UnityEngine.UI.ColorBlock', i5161[3], i5160.m_Colors)
  i5160.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i5161[4], i5160.m_SpriteState)
  i5160.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i5161[5], i5160.m_AnimationTriggers)
  i5160.m_Interactable = !!i5161[6]
  request.r(i5161[7], i5161[8], 0, i5160, 'm_TargetGraphic')
  return i5160
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i5162 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i5163 = data
  i5162.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i5163[0], i5162.m_PersistentCalls)
  return i5162
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i5164 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i5165 = data
  i5164.m_Mode = i5165[0]
  i5164.m_WrapAround = !!i5165[1]
  request.r(i5165[2], i5165[3], 0, i5164, 'm_SelectOnUp')
  request.r(i5165[4], i5165[5], 0, i5164, 'm_SelectOnDown')
  request.r(i5165[6], i5165[7], 0, i5164, 'm_SelectOnLeft')
  request.r(i5165[8], i5165[9], 0, i5164, 'm_SelectOnRight')
  return i5164
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i5166 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i5167 = data
  i5166.m_NormalColor = new pc.Color(i5167[0], i5167[1], i5167[2], i5167[3])
  i5166.m_HighlightedColor = new pc.Color(i5167[4], i5167[5], i5167[6], i5167[7])
  i5166.m_PressedColor = new pc.Color(i5167[8], i5167[9], i5167[10], i5167[11])
  i5166.m_SelectedColor = new pc.Color(i5167[12], i5167[13], i5167[14], i5167[15])
  i5166.m_DisabledColor = new pc.Color(i5167[16], i5167[17], i5167[18], i5167[19])
  i5166.m_ColorMultiplier = i5167[20]
  i5166.m_FadeDuration = i5167[21]
  return i5166
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i5168 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i5169 = data
  request.r(i5169[0], i5169[1], 0, i5168, 'm_HighlightedSprite')
  request.r(i5169[2], i5169[3], 0, i5168, 'm_PressedSprite')
  request.r(i5169[4], i5169[5], 0, i5168, 'm_SelectedSprite')
  request.r(i5169[6], i5169[7], 0, i5168, 'm_DisabledSprite')
  return i5168
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i5170 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i5171 = data
  i5170.m_NormalTrigger = i5171[0]
  i5170.m_HighlightedTrigger = i5171[1]
  i5170.m_PressedTrigger = i5171[2]
  i5170.m_SelectedTrigger = i5171[3]
  i5170.m_DisabledTrigger = i5171[4]
  return i5170
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i5172 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i5173 = data
  i5172.m_hasFontAssetChanged = !!i5173[0]
  request.r(i5173[1], i5173[2], 0, i5172, 'm_baseMaterial')
  i5172.m_maskOffset = new pc.Vec4( i5173[3], i5173[4], i5173[5], i5173[6] )
  i5172.m_text = i5173[7]
  i5172.m_isRightToLeft = !!i5173[8]
  request.r(i5173[9], i5173[10], 0, i5172, 'm_fontAsset')
  request.r(i5173[11], i5173[12], 0, i5172, 'm_sharedMaterial')
  var i5175 = i5173[13]
  var i5174 = []
  for(var i = 0; i < i5175.length; i += 2) {
  request.r(i5175[i + 0], i5175[i + 1], 2, i5174, '')
  }
  i5172.m_fontSharedMaterials = i5174
  request.r(i5173[14], i5173[15], 0, i5172, 'm_fontMaterial')
  var i5177 = i5173[16]
  var i5176 = []
  for(var i = 0; i < i5177.length; i += 2) {
  request.r(i5177[i + 0], i5177[i + 1], 2, i5176, '')
  }
  i5172.m_fontMaterials = i5176
  i5172.m_fontColor32 = UnityEngine.Color32.ConstructColor(i5173[17], i5173[18], i5173[19], i5173[20])
  i5172.m_fontColor = new pc.Color(i5173[21], i5173[22], i5173[23], i5173[24])
  i5172.m_enableVertexGradient = !!i5173[25]
  i5172.m_colorMode = i5173[26]
  i5172.m_fontColorGradient = request.d('TMPro.VertexGradient', i5173[27], i5172.m_fontColorGradient)
  request.r(i5173[28], i5173[29], 0, i5172, 'm_fontColorGradientPreset')
  request.r(i5173[30], i5173[31], 0, i5172, 'm_spriteAsset')
  i5172.m_tintAllSprites = !!i5173[32]
  request.r(i5173[33], i5173[34], 0, i5172, 'm_StyleSheet')
  i5172.m_TextStyleHashCode = i5173[35]
  i5172.m_overrideHtmlColors = !!i5173[36]
  i5172.m_faceColor = UnityEngine.Color32.ConstructColor(i5173[37], i5173[38], i5173[39], i5173[40])
  i5172.m_fontSize = i5173[41]
  i5172.m_fontSizeBase = i5173[42]
  i5172.m_fontWeight = i5173[43]
  i5172.m_enableAutoSizing = !!i5173[44]
  i5172.m_fontSizeMin = i5173[45]
  i5172.m_fontSizeMax = i5173[46]
  i5172.m_fontStyle = i5173[47]
  i5172.m_HorizontalAlignment = i5173[48]
  i5172.m_VerticalAlignment = i5173[49]
  i5172.m_textAlignment = i5173[50]
  i5172.m_characterSpacing = i5173[51]
  i5172.m_wordSpacing = i5173[52]
  i5172.m_lineSpacing = i5173[53]
  i5172.m_lineSpacingMax = i5173[54]
  i5172.m_paragraphSpacing = i5173[55]
  i5172.m_charWidthMaxAdj = i5173[56]
  i5172.m_enableWordWrapping = !!i5173[57]
  i5172.m_wordWrappingRatios = i5173[58]
  i5172.m_overflowMode = i5173[59]
  request.r(i5173[60], i5173[61], 0, i5172, 'm_linkedTextComponent')
  request.r(i5173[62], i5173[63], 0, i5172, 'parentLinkedComponent')
  i5172.m_enableKerning = !!i5173[64]
  i5172.m_enableExtraPadding = !!i5173[65]
  i5172.checkPaddingRequired = !!i5173[66]
  i5172.m_isRichText = !!i5173[67]
  i5172.m_parseCtrlCharacters = !!i5173[68]
  i5172.m_isOrthographic = !!i5173[69]
  i5172.m_isCullingEnabled = !!i5173[70]
  i5172.m_horizontalMapping = i5173[71]
  i5172.m_verticalMapping = i5173[72]
  i5172.m_uvLineOffset = i5173[73]
  i5172.m_geometrySortingOrder = i5173[74]
  i5172.m_IsTextObjectScaleStatic = !!i5173[75]
  i5172.m_VertexBufferAutoSizeReduction = !!i5173[76]
  i5172.m_useMaxVisibleDescender = !!i5173[77]
  i5172.m_pageToDisplay = i5173[78]
  i5172.m_margin = new pc.Vec4( i5173[79], i5173[80], i5173[81], i5173[82] )
  i5172.m_isUsingLegacyAnimationComponent = !!i5173[83]
  i5172.m_isVolumetricText = !!i5173[84]
  request.r(i5173[85], i5173[86], 0, i5172, 'm_Material')
  i5172.m_Maskable = !!i5173[87]
  i5172.m_Color = new pc.Color(i5173[88], i5173[89], i5173[90], i5173[91])
  i5172.m_RaycastTarget = !!i5173[92]
  i5172.m_RaycastPadding = new pc.Vec4( i5173[93], i5173[94], i5173[95], i5173[96] )
  return i5172
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i5178 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i5179 = data
  request.r(i5179[0], i5179[1], 0, i5178, 'm_FirstSelected')
  i5178.m_sendNavigationEvents = !!i5179[2]
  i5178.m_DragThreshold = i5179[3]
  return i5178
}

Deserializers["UnityEngine.InputSystem.UI.InputSystemUIInputModule"] = function (request, data, root) {
  var i5180 = root || request.c( 'UnityEngine.InputSystem.UI.InputSystemUIInputModule' )
  var i5181 = data
  i5180.m_MoveRepeatDelay = i5181[0]
  i5180.m_MoveRepeatRate = i5181[1]
  request.r(i5181[2], i5181[3], 0, i5180, 'm_XRTrackingOrigin')
  request.r(i5181[4], i5181[5], 0, i5180, 'm_ActionsAsset')
  request.r(i5181[6], i5181[7], 0, i5180, 'm_PointAction')
  request.r(i5181[8], i5181[9], 0, i5180, 'm_MoveAction')
  request.r(i5181[10], i5181[11], 0, i5180, 'm_SubmitAction')
  request.r(i5181[12], i5181[13], 0, i5180, 'm_CancelAction')
  request.r(i5181[14], i5181[15], 0, i5180, 'm_LeftClickAction')
  request.r(i5181[16], i5181[17], 0, i5180, 'm_MiddleClickAction')
  request.r(i5181[18], i5181[19], 0, i5180, 'm_RightClickAction')
  request.r(i5181[20], i5181[21], 0, i5180, 'm_ScrollWheelAction')
  request.r(i5181[22], i5181[23], 0, i5180, 'm_TrackedDevicePositionAction')
  request.r(i5181[24], i5181[25], 0, i5180, 'm_TrackedDeviceOrientationAction')
  i5180.m_DeselectOnBackgroundClick = !!i5181[26]
  i5180.m_PointerBehavior = i5181[27]
  i5180.m_CursorLockBehavior = i5181[28]
  i5180.m_ScrollDeltaPerTick = i5181[29]
  i5180.m_SendPointerHoverToParent = !!i5181[30]
  return i5180
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i5182 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i5183 = data
  i5182.ambientIntensity = i5183[0]
  i5182.reflectionIntensity = i5183[1]
  i5182.ambientMode = i5183[2]
  i5182.ambientLight = new pc.Color(i5183[3], i5183[4], i5183[5], i5183[6])
  i5182.ambientSkyColor = new pc.Color(i5183[7], i5183[8], i5183[9], i5183[10])
  i5182.ambientGroundColor = new pc.Color(i5183[11], i5183[12], i5183[13], i5183[14])
  i5182.ambientEquatorColor = new pc.Color(i5183[15], i5183[16], i5183[17], i5183[18])
  i5182.fogColor = new pc.Color(i5183[19], i5183[20], i5183[21], i5183[22])
  i5182.fogEndDistance = i5183[23]
  i5182.fogStartDistance = i5183[24]
  i5182.fogDensity = i5183[25]
  i5182.fog = !!i5183[26]
  request.r(i5183[27], i5183[28], 0, i5182, 'skybox')
  i5182.fogMode = i5183[29]
  var i5185 = i5183[30]
  var i5184 = []
  for(var i = 0; i < i5185.length; i += 1) {
    i5184.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i5185[i + 0]) );
  }
  i5182.lightmaps = i5184
  i5182.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i5183[31], i5182.lightProbes)
  i5182.lightmapsMode = i5183[32]
  i5182.mixedBakeMode = i5183[33]
  i5182.environmentLightingMode = i5183[34]
  i5182.ambientProbe = new pc.SphericalHarmonicsL2(i5183[35])
  request.r(i5183[36], i5183[37], 0, i5182, 'customReflection')
  request.r(i5183[38], i5183[39], 0, i5182, 'defaultReflection')
  i5182.defaultReflectionMode = i5183[40]
  i5182.defaultReflectionResolution = i5183[41]
  i5182.sunLightObjectId = i5183[42]
  i5182.pixelLightCount = i5183[43]
  i5182.defaultReflectionHDR = !!i5183[44]
  i5182.hasLightDataAsset = !!i5183[45]
  i5182.hasManualGenerate = !!i5183[46]
  return i5182
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i5188 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i5189 = data
  request.r(i5189[0], i5189[1], 0, i5188, 'lightmapColor')
  request.r(i5189[2], i5189[3], 0, i5188, 'lightmapDirection')
  request.r(i5189[4], i5189[5], 0, i5188, 'shadowMask')
  return i5188
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i5190 = root || new UnityEngine.LightProbes()
  var i5191 = data
  return i5190
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.UniversalRenderPipelineAsset"] = function (request, data, root) {
  var i5198 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.UniversalRenderPipelineAsset' )
  var i5199 = data
  i5198.AdditionalLightsRenderingMode = i5199[0]
  i5198.LightRenderingMode = request.d('Luna.Unity.DTO.UnityEngine.Assets.LightRenderingMode', i5199[1], i5198.LightRenderingMode)
  i5198.MainLightRenderingModeValue = i5199[2]
  i5198.SupportsMainLightShadows = !!i5199[3]
  i5198.MixedLightingSupported = !!i5199[4]
  i5198.MainLightShadowmapResolutionValue = i5199[5]
  i5198.SupportsSoftShadows = !!i5199[6]
  i5198.SoftShadowQualityValue = i5199[7]
  i5198.ShadowDistance = i5199[8]
  i5198.ShadowCascadeCount = i5199[9]
  i5198.Cascade2Split = i5199[10]
  i5198.Cascade3Split = new pc.Vec2( i5199[11], i5199[12] )
  i5198.Cascade4Split = new pc.Vec3( i5199[13], i5199[14], i5199[15] )
  i5198.CascadeBorder = i5199[16]
  i5198.ShadowDepthBias = i5199[17]
  i5198.ShadowNormalBias = i5199[18]
  i5198.RequireDepthTexture = !!i5199[19]
  i5198.RequireOpaqueTexture = !!i5199[20]
  i5198.scriptableRendererData = request.d('Luna.Unity.DTO.UnityEngine.Assets.ScriptableRendererData', i5199[21], i5198.scriptableRendererData)
  return i5198
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.LightRenderingMode"] = function (request, data, root) {
  var i5200 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.LightRenderingMode' )
  var i5201 = data
  i5200.Disabled = i5201[0]
  i5200.PerVertex = i5201[1]
  i5200.PerPixel = i5201[2]
  return i5200
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ScriptableRendererData"] = function (request, data, root) {
  var i5202 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ScriptableRendererData' )
  var i5203 = data
  i5202.opaqueLayerMask = i5203[0]
  i5202.transparentLayerMask = i5203[1]
  var i5205 = i5203[2]
  var i5204 = []
  for(var i = 0; i < i5205.length; i += 1) {
    i5204.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderObjects', i5205[i + 0]) );
  }
  i5202.RenderObjectsFeatures = i5204
  i5202.name = i5203[3]
  return i5202
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderObjects"] = function (request, data, root) {
  var i5208 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderObjects' )
  var i5209 = data
  i5208.settings = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+RenderObjectsSettings', i5209[0], i5208.settings)
  i5208.name = i5209[1]
  i5208.typeName = i5209[2]
  return i5208
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i5210 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i5211 = data
  var i5213 = i5211[0]
  var i5212 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i5213.length; i += 1) {
    i5212.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i5213[i + 0]));
  }
  i5210.ShaderCompilationErrors = i5212
  i5210.name = i5211[1]
  i5210.guid = i5211[2]
  var i5215 = i5211[3]
  var i5214 = []
  for(var i = 0; i < i5215.length; i += 1) {
    i5214.push( i5215[i + 0] );
  }
  i5210.shaderDefinedKeywords = i5214
  var i5217 = i5211[4]
  var i5216 = []
  for(var i = 0; i < i5217.length; i += 1) {
    i5216.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i5217[i + 0]) );
  }
  i5210.passes = i5216
  var i5219 = i5211[5]
  var i5218 = []
  for(var i = 0; i < i5219.length; i += 1) {
    i5218.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i5219[i + 0]) );
  }
  i5210.usePasses = i5218
  var i5221 = i5211[6]
  var i5220 = []
  for(var i = 0; i < i5221.length; i += 1) {
    i5220.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i5221[i + 0]) );
  }
  i5210.defaultParameterValues = i5220
  request.r(i5211[7], i5211[8], 0, i5210, 'unityFallbackShader')
  i5210.readDepth = !!i5211[9]
  i5210.hasDepthOnlyPass = !!i5211[10]
  i5210.isCreatedByShaderGraph = !!i5211[11]
  i5210.disableBatching = !!i5211[12]
  i5210.compiled = !!i5211[13]
  return i5210
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i5224 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i5225 = data
  i5224.shaderName = i5225[0]
  i5224.errorMessage = i5225[1]
  return i5224
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i5230 = root || new pc.UnityShaderPass()
  var i5231 = data
  i5230.id = i5231[0]
  i5230.subShaderIndex = i5231[1]
  i5230.name = i5231[2]
  i5230.passType = i5231[3]
  i5230.grabPassTextureName = i5231[4]
  i5230.usePass = !!i5231[5]
  i5230.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5231[6], i5230.zTest)
  i5230.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5231[7], i5230.zWrite)
  i5230.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5231[8], i5230.culling)
  i5230.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i5231[9], i5230.blending)
  i5230.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i5231[10], i5230.alphaBlending)
  i5230.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5231[11], i5230.colorWriteMask)
  i5230.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5231[12], i5230.offsetUnits)
  i5230.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5231[13], i5230.offsetFactor)
  i5230.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5231[14], i5230.stencilRef)
  i5230.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5231[15], i5230.stencilReadMask)
  i5230.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5231[16], i5230.stencilWriteMask)
  i5230.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i5231[17], i5230.stencilOp)
  i5230.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i5231[18], i5230.stencilOpFront)
  i5230.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i5231[19], i5230.stencilOpBack)
  var i5233 = i5231[20]
  var i5232 = []
  for(var i = 0; i < i5233.length; i += 1) {
    i5232.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i5233[i + 0]) );
  }
  i5230.tags = i5232
  var i5235 = i5231[21]
  var i5234 = []
  for(var i = 0; i < i5235.length; i += 1) {
    i5234.push( i5235[i + 0] );
  }
  i5230.passDefinedKeywords = i5234
  var i5237 = i5231[22]
  var i5236 = []
  for(var i = 0; i < i5237.length; i += 1) {
    i5236.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i5237[i + 0]) );
  }
  i5230.passDefinedKeywordGroups = i5236
  var i5239 = i5231[23]
  var i5238 = []
  for(var i = 0; i < i5239.length; i += 1) {
    i5238.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i5239[i + 0]) );
  }
  i5230.variants = i5238
  var i5241 = i5231[24]
  var i5240 = []
  for(var i = 0; i < i5241.length; i += 1) {
    i5240.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i5241[i + 0]) );
  }
  i5230.excludedVariants = i5240
  i5230.hasDepthReader = !!i5231[25]
  return i5230
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i5242 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i5243 = data
  i5242.val = i5243[0]
  i5242.name = i5243[1]
  return i5242
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i5244 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i5245 = data
  i5244.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5245[0], i5244.src)
  i5244.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5245[1], i5244.dst)
  i5244.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5245[2], i5244.op)
  return i5244
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i5246 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i5247 = data
  i5246.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5247[0], i5246.pass)
  i5246.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5247[1], i5246.fail)
  i5246.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5247[2], i5246.zFail)
  i5246.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i5247[3], i5246.comp)
  return i5246
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i5250 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i5251 = data
  i5250.name = i5251[0]
  i5250.value = i5251[1]
  return i5250
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i5254 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i5255 = data
  var i5257 = i5255[0]
  var i5256 = []
  for(var i = 0; i < i5257.length; i += 1) {
    i5256.push( i5257[i + 0] );
  }
  i5254.keywords = i5256
  i5254.hasDiscard = !!i5255[1]
  return i5254
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i5260 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i5261 = data
  i5260.passId = i5261[0]
  i5260.subShaderIndex = i5261[1]
  var i5263 = i5261[2]
  var i5262 = []
  for(var i = 0; i < i5263.length; i += 1) {
    i5262.push( i5263[i + 0] );
  }
  i5260.keywords = i5262
  i5260.vertexProgram = i5261[3]
  i5260.fragmentProgram = i5261[4]
  i5260.exportedForWebGl2 = !!i5261[5]
  i5260.readDepth = !!i5261[6]
  return i5260
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i5266 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i5267 = data
  request.r(i5267[0], i5267[1], 0, i5266, 'shader')
  i5266.pass = i5267[2]
  return i5266
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i5270 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i5271 = data
  i5270.name = i5271[0]
  i5270.type = i5271[1]
  i5270.value = new pc.Vec4( i5271[2], i5271[3], i5271[4], i5271[5] )
  i5270.textureValue = i5271[6]
  i5270.shaderPropertyFlag = i5271[7]
  return i5270
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i5272 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i5273 = data
  i5272.name = i5273[0]
  request.r(i5273[1], i5273[2], 0, i5272, 'texture')
  i5272.aabb = i5273[3]
  i5272.vertices = i5273[4]
  i5272.triangles = i5273[5]
  i5272.textureRect = UnityEngine.Rect.MinMaxRect(i5273[6], i5273[7], i5273[8], i5273[9])
  i5272.packedRect = UnityEngine.Rect.MinMaxRect(i5273[10], i5273[11], i5273[12], i5273[13])
  i5272.border = new pc.Vec4( i5273[14], i5273[15], i5273[16], i5273[17] )
  i5272.transparency = i5273[18]
  i5272.bounds = i5273[19]
  i5272.pixelsPerUnit = i5273[20]
  i5272.textureWidth = i5273[21]
  i5272.textureHeight = i5273[22]
  i5272.nativeSize = new pc.Vec2( i5273[23], i5273[24] )
  i5272.pivot = new pc.Vec2( i5273[25], i5273[26] )
  i5272.textureRectOffset = new pc.Vec2( i5273[27], i5273[28] )
  return i5272
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i5274 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i5275 = data
  i5274.name = i5275[0]
  return i5274
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i5276 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i5277 = data
  i5276.name = i5277[0]
  i5276.wrapMode = i5277[1]
  i5276.isLooping = !!i5277[2]
  i5276.length = i5277[3]
  var i5279 = i5277[4]
  var i5278 = []
  for(var i = 0; i < i5279.length; i += 1) {
    i5278.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i5279[i + 0]) );
  }
  i5276.curves = i5278
  var i5281 = i5277[5]
  var i5280 = []
  for(var i = 0; i < i5281.length; i += 1) {
    i5280.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i5281[i + 0]) );
  }
  i5276.events = i5280
  i5276.halfPrecision = !!i5277[6]
  i5276._frameRate = i5277[7]
  i5276.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i5277[8], i5276.localBounds)
  i5276.hasMuscleCurves = !!i5277[9]
  var i5283 = i5277[10]
  var i5282 = []
  for(var i = 0; i < i5283.length; i += 1) {
    i5282.push( i5283[i + 0] );
  }
  i5276.clipMuscleConstant = i5282
  i5276.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i5277[11], i5276.clipBindingConstant)
  return i5276
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i5286 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i5287 = data
  i5286.path = i5287[0]
  i5286.hash = i5287[1]
  i5286.componentType = i5287[2]
  i5286.property = i5287[3]
  i5286.keys = i5287[4]
  var i5289 = i5287[5]
  var i5288 = []
  for(var i = 0; i < i5289.length; i += 1) {
    i5288.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i5289[i + 0]) );
  }
  i5286.objectReferenceKeys = i5288
  return i5286
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i5292 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i5293 = data
  i5292.time = i5293[0]
  request.r(i5293[1], i5293[2], 0, i5292, 'value')
  return i5292
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i5296 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i5297 = data
  i5296.functionName = i5297[0]
  i5296.floatParameter = i5297[1]
  i5296.intParameter = i5297[2]
  i5296.stringParameter = i5297[3]
  request.r(i5297[4], i5297[5], 0, i5296, 'objectReferenceParameter')
  i5296.time = i5297[6]
  return i5296
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i5298 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i5299 = data
  i5298.center = new pc.Vec3( i5299[0], i5299[1], i5299[2] )
  i5298.extends = new pc.Vec3( i5299[3], i5299[4], i5299[5] )
  return i5298
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i5302 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i5303 = data
  var i5305 = i5303[0]
  var i5304 = []
  for(var i = 0; i < i5305.length; i += 1) {
    i5304.push( i5305[i + 0] );
  }
  i5302.genericBindings = i5304
  var i5307 = i5303[1]
  var i5306 = []
  for(var i = 0; i < i5307.length; i += 1) {
    i5306.push( i5307[i + 0] );
  }
  i5302.pptrCurveMapping = i5306
  return i5302
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i5308 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i5309 = data
  i5308.name = i5309[0]
  i5308.ascent = i5309[1]
  i5308.originalLineHeight = i5309[2]
  i5308.fontSize = i5309[3]
  var i5311 = i5309[4]
  var i5310 = []
  for(var i = 0; i < i5311.length; i += 1) {
    i5310.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i5311[i + 0]) );
  }
  i5308.characterInfo = i5310
  request.r(i5309[5], i5309[6], 0, i5308, 'texture')
  i5308.originalFontSize = i5309[7]
  return i5308
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i5314 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i5315 = data
  i5314.index = i5315[0]
  i5314.advance = i5315[1]
  i5314.bearing = i5315[2]
  i5314.glyphWidth = i5315[3]
  i5314.glyphHeight = i5315[4]
  i5314.minX = i5315[5]
  i5314.maxX = i5315[6]
  i5314.minY = i5315[7]
  i5314.maxY = i5315[8]
  i5314.uvBottomLeftX = i5315[9]
  i5314.uvBottomLeftY = i5315[10]
  i5314.uvBottomRightX = i5315[11]
  i5314.uvBottomRightY = i5315[12]
  i5314.uvTopLeftX = i5315[13]
  i5314.uvTopLeftY = i5315[14]
  i5314.uvTopRightX = i5315[15]
  i5314.uvTopRightY = i5315[16]
  return i5314
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i5316 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i5317 = data
  i5316.name = i5317[0]
  var i5319 = i5317[1]
  var i5318 = []
  for(var i = 0; i < i5319.length; i += 1) {
    i5318.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i5319[i + 0]) );
  }
  i5316.layers = i5318
  var i5321 = i5317[2]
  var i5320 = []
  for(var i = 0; i < i5321.length; i += 1) {
    i5320.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i5321[i + 0]) );
  }
  i5316.parameters = i5320
  i5316.animationClips = i5317[3]
  i5316.avatarUnsupported = i5317[4]
  return i5316
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i5324 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i5325 = data
  i5324.name = i5325[0]
  i5324.defaultWeight = i5325[1]
  i5324.blendingMode = i5325[2]
  i5324.avatarMask = i5325[3]
  i5324.syncedLayerIndex = i5325[4]
  i5324.syncedLayerAffectsTiming = !!i5325[5]
  i5324.syncedLayers = i5325[6]
  i5324.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i5325[7], i5324.stateMachine)
  return i5324
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i5326 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i5327 = data
  i5326.id = i5327[0]
  i5326.name = i5327[1]
  i5326.path = i5327[2]
  var i5329 = i5327[3]
  var i5328 = []
  for(var i = 0; i < i5329.length; i += 1) {
    i5328.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i5329[i + 0]) );
  }
  i5326.states = i5328
  var i5331 = i5327[4]
  var i5330 = []
  for(var i = 0; i < i5331.length; i += 1) {
    i5330.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i5331[i + 0]) );
  }
  i5326.machines = i5330
  var i5333 = i5327[5]
  var i5332 = []
  for(var i = 0; i < i5333.length; i += 1) {
    i5332.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i5333[i + 0]) );
  }
  i5326.entryStateTransitions = i5332
  var i5335 = i5327[6]
  var i5334 = []
  for(var i = 0; i < i5335.length; i += 1) {
    i5334.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i5335[i + 0]) );
  }
  i5326.exitStateTransitions = i5334
  var i5337 = i5327[7]
  var i5336 = []
  for(var i = 0; i < i5337.length; i += 1) {
    i5336.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i5337[i + 0]) );
  }
  i5326.anyStateTransitions = i5336
  i5326.defaultStateId = i5327[8]
  return i5326
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i5340 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i5341 = data
  i5340.id = i5341[0]
  i5340.name = i5341[1]
  i5340.cycleOffset = i5341[2]
  i5340.cycleOffsetParameter = i5341[3]
  i5340.cycleOffsetParameterActive = !!i5341[4]
  i5340.mirror = !!i5341[5]
  i5340.mirrorParameter = i5341[6]
  i5340.mirrorParameterActive = !!i5341[7]
  i5340.motionId = i5341[8]
  i5340.nameHash = i5341[9]
  i5340.fullPathHash = i5341[10]
  i5340.speed = i5341[11]
  i5340.speedParameter = i5341[12]
  i5340.speedParameterActive = !!i5341[13]
  i5340.tag = i5341[14]
  i5340.tagHash = i5341[15]
  i5340.writeDefaultValues = !!i5341[16]
  var i5343 = i5341[17]
  var i5342 = []
  for(var i = 0; i < i5343.length; i += 2) {
  request.r(i5343[i + 0], i5343[i + 1], 2, i5342, '')
  }
  i5340.behaviours = i5342
  var i5345 = i5341[18]
  var i5344 = []
  for(var i = 0; i < i5345.length; i += 1) {
    i5344.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i5345[i + 0]) );
  }
  i5340.transitions = i5344
  return i5340
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i5350 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i5351 = data
  i5350.fullPath = i5351[0]
  i5350.canTransitionToSelf = !!i5351[1]
  i5350.duration = i5351[2]
  i5350.exitTime = i5351[3]
  i5350.hasExitTime = !!i5351[4]
  i5350.hasFixedDuration = !!i5351[5]
  i5350.interruptionSource = i5351[6]
  i5350.offset = i5351[7]
  i5350.orderedInterruption = !!i5351[8]
  i5350.destinationStateId = i5351[9]
  i5350.isExit = !!i5351[10]
  i5350.mute = !!i5351[11]
  i5350.solo = !!i5351[12]
  var i5353 = i5351[13]
  var i5352 = []
  for(var i = 0; i < i5353.length; i += 1) {
    i5352.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i5353[i + 0]) );
  }
  i5350.conditions = i5352
  return i5350
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i5356 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i5357 = data
  i5356.mode = i5357[0]
  i5356.parameter = i5357[1]
  i5356.threshold = i5357[2]
  return i5356
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i5362 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i5363 = data
  i5362.destinationStateId = i5363[0]
  i5362.isExit = !!i5363[1]
  i5362.mute = !!i5363[2]
  i5362.solo = !!i5363[3]
  var i5365 = i5363[4]
  var i5364 = []
  for(var i = 0; i < i5365.length; i += 1) {
    i5364.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i5365[i + 0]) );
  }
  i5362.conditions = i5364
  return i5362
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i5368 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i5369 = data
  i5368.defaultBool = !!i5369[0]
  i5368.defaultFloat = i5369[1]
  i5368.defaultInt = i5369[2]
  i5368.name = i5369[3]
  i5368.nameHash = i5369[4]
  i5368.type = i5369[5]
  return i5368
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i5370 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i5371 = data
  i5370.name = i5371[0]
  i5370.bytes64 = i5371[1]
  i5370.data = i5371[2]
  return i5370
}

Deserializers["UnityEngine.Rendering.VolumeProfile"] = function (request, data, root) {
  var i5372 = root || request.c( 'UnityEngine.Rendering.VolumeProfile' )
  var i5373 = data
  var i5375 = i5373[0]
  var i5374 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Rendering.VolumeComponent')))
  for(var i = 0; i < i5375.length; i += 2) {
  request.r(i5375[i + 0], i5375[i + 1], 1, i5374, '')
  }
  i5372.components = i5374
  return i5372
}

Deserializers["UnityEngine.Rendering.Universal.Tonemapping"] = function (request, data, root) {
  var i5378 = root || request.c( 'UnityEngine.Rendering.Universal.Tonemapping' )
  var i5379 = data
  i5378.mode = request.d('UnityEngine.Rendering.Universal.TonemappingModeParameter', i5379[0], i5378.mode)
  i5378.neutralHDRRangeReductionMode = request.d('UnityEngine.Rendering.Universal.NeutralRangeReductionModeParameter', i5379[1], i5378.neutralHDRRangeReductionMode)
  i5378.acesPreset = request.d('UnityEngine.Rendering.Universal.HDRACESPresetParameter', i5379[2], i5378.acesPreset)
  i5378.hueShiftAmount = request.d('UnityEngine.Rendering.ClampedFloatParameter', i5379[3], i5378.hueShiftAmount)
  i5378.detectPaperWhite = request.d('UnityEngine.Rendering.BoolParameter', i5379[4], i5378.detectPaperWhite)
  i5378.paperWhite = request.d('UnityEngine.Rendering.ClampedFloatParameter', i5379[5], i5378.paperWhite)
  i5378.detectBrightnessLimits = request.d('UnityEngine.Rendering.BoolParameter', i5379[6], i5378.detectBrightnessLimits)
  i5378.minNits = request.d('UnityEngine.Rendering.ClampedFloatParameter', i5379[7], i5378.minNits)
  i5378.maxNits = request.d('UnityEngine.Rendering.ClampedFloatParameter', i5379[8], i5378.maxNits)
  i5378.active = !!i5379[9]
  return i5378
}

Deserializers["UnityEngine.Rendering.Universal.TonemappingModeParameter"] = function (request, data, root) {
  var i5380 = root || request.c( 'UnityEngine.Rendering.Universal.TonemappingModeParameter' )
  var i5381 = data
  i5380.m_Value = i5381[0]
  i5380.m_OverrideState = !!i5381[1]
  return i5380
}

Deserializers["UnityEngine.Rendering.Universal.NeutralRangeReductionModeParameter"] = function (request, data, root) {
  var i5382 = root || request.c( 'UnityEngine.Rendering.Universal.NeutralRangeReductionModeParameter' )
  var i5383 = data
  i5382.m_Value = i5383[0]
  i5382.m_OverrideState = !!i5383[1]
  return i5382
}

Deserializers["UnityEngine.Rendering.Universal.HDRACESPresetParameter"] = function (request, data, root) {
  var i5384 = root || request.c( 'UnityEngine.Rendering.Universal.HDRACESPresetParameter' )
  var i5385 = data
  i5384.m_Value = i5385[0]
  i5384.m_OverrideState = !!i5385[1]
  return i5384
}

Deserializers["UnityEngine.Rendering.ClampedFloatParameter"] = function (request, data, root) {
  var i5386 = root || request.c( 'UnityEngine.Rendering.ClampedFloatParameter' )
  var i5387 = data
  i5386.m_Value = i5387[0]
  i5386.m_OverrideState = !!i5387[1]
  return i5386
}

Deserializers["UnityEngine.Rendering.BoolParameter"] = function (request, data, root) {
  var i5388 = root || request.c( 'UnityEngine.Rendering.BoolParameter' )
  var i5389 = data
  i5388.m_Value = !!i5389[0]
  i5388.m_OverrideState = !!i5389[1]
  return i5388
}

Deserializers["UnityEngine.Rendering.Universal.Bloom"] = function (request, data, root) {
  var i5390 = root || request.c( 'UnityEngine.Rendering.Universal.Bloom' )
  var i5391 = data
  i5390.skipIterations = request.d('UnityEngine.Rendering.ClampedIntParameter', i5391[0], i5390.skipIterations)
  i5390.threshold = request.d('UnityEngine.Rendering.MinFloatParameter', i5391[1], i5390.threshold)
  i5390.intensity = request.d('UnityEngine.Rendering.MinFloatParameter', i5391[2], i5390.intensity)
  i5390.scatter = request.d('UnityEngine.Rendering.ClampedFloatParameter', i5391[3], i5390.scatter)
  i5390.clamp = request.d('UnityEngine.Rendering.MinFloatParameter', i5391[4], i5390.clamp)
  i5390.tint = request.d('UnityEngine.Rendering.ColorParameter', i5391[5], i5390.tint)
  i5390.highQualityFiltering = request.d('UnityEngine.Rendering.BoolParameter', i5391[6], i5390.highQualityFiltering)
  i5390.downscale = request.d('UnityEngine.Rendering.Universal.DownscaleParameter', i5391[7], i5390.downscale)
  i5390.maxIterations = request.d('UnityEngine.Rendering.ClampedIntParameter', i5391[8], i5390.maxIterations)
  i5390.dirtTexture = request.d('UnityEngine.Rendering.TextureParameter', i5391[9], i5390.dirtTexture)
  i5390.dirtIntensity = request.d('UnityEngine.Rendering.MinFloatParameter', i5391[10], i5390.dirtIntensity)
  i5390.active = !!i5391[11]
  return i5390
}

Deserializers["UnityEngine.Rendering.ClampedIntParameter"] = function (request, data, root) {
  var i5392 = root || request.c( 'UnityEngine.Rendering.ClampedIntParameter' )
  var i5393 = data
  i5392.m_Value = i5393[0]
  i5392.m_OverrideState = !!i5393[1]
  return i5392
}

Deserializers["UnityEngine.Rendering.MinFloatParameter"] = function (request, data, root) {
  var i5394 = root || request.c( 'UnityEngine.Rendering.MinFloatParameter' )
  var i5395 = data
  i5394.m_Value = i5395[0]
  i5394.m_OverrideState = !!i5395[1]
  return i5394
}

Deserializers["UnityEngine.Rendering.ColorParameter"] = function (request, data, root) {
  var i5396 = root || request.c( 'UnityEngine.Rendering.ColorParameter' )
  var i5397 = data
  i5396.m_Value = new pc.Color(i5397[0], i5397[1], i5397[2], i5397[3])
  i5396.m_OverrideState = !!i5397[4]
  return i5396
}

Deserializers["UnityEngine.Rendering.Universal.DownscaleParameter"] = function (request, data, root) {
  var i5398 = root || request.c( 'UnityEngine.Rendering.Universal.DownscaleParameter' )
  var i5399 = data
  i5398.m_Value = i5399[0]
  i5398.m_OverrideState = !!i5399[1]
  return i5398
}

Deserializers["UnityEngine.Rendering.TextureParameter"] = function (request, data, root) {
  var i5400 = root || request.c( 'UnityEngine.Rendering.TextureParameter' )
  var i5401 = data
  i5400.dimension = i5401[0]
  request.r(i5401[1], i5401[2], 0, i5400, 'm_Value')
  i5400.m_OverrideState = !!i5401[3]
  return i5400
}

Deserializers["UnityEngine.Rendering.Universal.MotionBlur"] = function (request, data, root) {
  var i5402 = root || request.c( 'UnityEngine.Rendering.Universal.MotionBlur' )
  var i5403 = data
  i5402.mode = request.d('UnityEngine.Rendering.Universal.MotionBlurModeParameter', i5403[0], i5402.mode)
  i5402.quality = request.d('UnityEngine.Rendering.Universal.MotionBlurQualityParameter', i5403[1], i5402.quality)
  i5402.intensity = request.d('UnityEngine.Rendering.ClampedFloatParameter', i5403[2], i5402.intensity)
  i5402.clamp = request.d('UnityEngine.Rendering.ClampedFloatParameter', i5403[3], i5402.clamp)
  i5402.active = !!i5403[4]
  return i5402
}

Deserializers["UnityEngine.Rendering.Universal.MotionBlurModeParameter"] = function (request, data, root) {
  var i5404 = root || request.c( 'UnityEngine.Rendering.Universal.MotionBlurModeParameter' )
  var i5405 = data
  i5404.m_Value = i5405[0]
  i5404.m_OverrideState = !!i5405[1]
  return i5404
}

Deserializers["UnityEngine.Rendering.Universal.MotionBlurQualityParameter"] = function (request, data, root) {
  var i5406 = root || request.c( 'UnityEngine.Rendering.Universal.MotionBlurQualityParameter' )
  var i5407 = data
  i5406.m_Value = i5407[0]
  i5406.m_OverrideState = !!i5407[1]
  return i5406
}

Deserializers["UnityEngine.Rendering.Universal.Vignette"] = function (request, data, root) {
  var i5408 = root || request.c( 'UnityEngine.Rendering.Universal.Vignette' )
  var i5409 = data
  i5408.color = request.d('UnityEngine.Rendering.ColorParameter', i5409[0], i5408.color)
  i5408.center = request.d('UnityEngine.Rendering.Vector2Parameter', i5409[1], i5408.center)
  i5408.intensity = request.d('UnityEngine.Rendering.ClampedFloatParameter', i5409[2], i5408.intensity)
  i5408.smoothness = request.d('UnityEngine.Rendering.ClampedFloatParameter', i5409[3], i5408.smoothness)
  i5408.rounded = request.d('UnityEngine.Rendering.BoolParameter', i5409[4], i5408.rounded)
  i5408.active = !!i5409[5]
  return i5408
}

Deserializers["UnityEngine.Rendering.Vector2Parameter"] = function (request, data, root) {
  var i5410 = root || request.c( 'UnityEngine.Rendering.Vector2Parameter' )
  var i5411 = data
  i5410.m_Value = new pc.Vec2( i5411[0], i5411[1] )
  i5410.m_OverrideState = !!i5411[2]
  return i5410
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i5412 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i5413 = data
  request.r(i5413[0], i5413[1], 0, i5412, 'atlas')
  i5412.normalStyle = i5413[2]
  i5412.normalSpacingOffset = i5413[3]
  i5412.boldStyle = i5413[4]
  i5412.boldSpacing = i5413[5]
  i5412.italicStyle = i5413[6]
  i5412.tabSize = i5413[7]
  i5412.hashCode = i5413[8]
  request.r(i5413[9], i5413[10], 0, i5412, 'material')
  i5412.materialHashCode = i5413[11]
  i5412.m_Version = i5413[12]
  i5412.m_SourceFontFileGUID = i5413[13]
  request.r(i5413[14], i5413[15], 0, i5412, 'm_SourceFontFile_EditorRef')
  request.r(i5413[16], i5413[17], 0, i5412, 'm_SourceFontFile')
  i5412.m_AtlasPopulationMode = i5413[18]
  i5412.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i5413[19], i5412.m_FaceInfo)
  var i5415 = i5413[20]
  var i5414 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i5415.length; i += 1) {
    i5414.add(request.d('UnityEngine.TextCore.Glyph', i5415[i + 0]));
  }
  i5412.m_GlyphTable = i5414
  var i5417 = i5413[21]
  var i5416 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i5417.length; i += 1) {
    i5416.add(request.d('TMPro.TMP_Character', i5417[i + 0]));
  }
  i5412.m_CharacterTable = i5416
  var i5419 = i5413[22]
  var i5418 = []
  for(var i = 0; i < i5419.length; i += 2) {
  request.r(i5419[i + 0], i5419[i + 1], 2, i5418, '')
  }
  i5412.m_AtlasTextures = i5418
  i5412.m_AtlasTextureIndex = i5413[23]
  i5412.m_IsMultiAtlasTexturesEnabled = !!i5413[24]
  i5412.m_ClearDynamicDataOnBuild = !!i5413[25]
  var i5421 = i5413[26]
  var i5420 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i5421.length; i += 1) {
    i5420.add(request.d('UnityEngine.TextCore.GlyphRect', i5421[i + 0]));
  }
  i5412.m_UsedGlyphRects = i5420
  var i5423 = i5413[27]
  var i5422 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i5423.length; i += 1) {
    i5422.add(request.d('UnityEngine.TextCore.GlyphRect', i5423[i + 0]));
  }
  i5412.m_FreeGlyphRects = i5422
  i5412.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i5413[28], i5412.m_fontInfo)
  i5412.m_AtlasWidth = i5413[29]
  i5412.m_AtlasHeight = i5413[30]
  i5412.m_AtlasPadding = i5413[31]
  i5412.m_AtlasRenderMode = i5413[32]
  var i5425 = i5413[33]
  var i5424 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i5425.length; i += 1) {
    i5424.add(request.d('TMPro.TMP_Glyph', i5425[i + 0]));
  }
  i5412.m_glyphInfoList = i5424
  i5412.m_KerningTable = request.d('TMPro.KerningTable', i5413[34], i5412.m_KerningTable)
  i5412.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i5413[35], i5412.m_FontFeatureTable)
  var i5427 = i5413[36]
  var i5426 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i5427.length; i += 2) {
  request.r(i5427[i + 0], i5427[i + 1], 1, i5426, '')
  }
  i5412.fallbackFontAssets = i5426
  var i5429 = i5413[37]
  var i5428 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i5429.length; i += 2) {
  request.r(i5429[i + 0], i5429[i + 1], 1, i5428, '')
  }
  i5412.m_FallbackFontAssetTable = i5428
  i5412.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i5413[38], i5412.m_CreationSettings)
  var i5431 = i5413[39]
  var i5430 = []
  for(var i = 0; i < i5431.length; i += 1) {
    i5430.push( request.d('TMPro.TMP_FontWeightPair', i5431[i + 0]) );
  }
  i5412.m_FontWeightTable = i5430
  var i5433 = i5413[40]
  var i5432 = []
  for(var i = 0; i < i5433.length; i += 1) {
    i5432.push( request.d('TMPro.TMP_FontWeightPair', i5433[i + 0]) );
  }
  i5412.fontWeights = i5432
  return i5412
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i5434 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i5435 = data
  i5434.m_FaceIndex = i5435[0]
  i5434.m_FamilyName = i5435[1]
  i5434.m_StyleName = i5435[2]
  i5434.m_PointSize = i5435[3]
  i5434.m_Scale = i5435[4]
  i5434.m_UnitsPerEM = i5435[5]
  i5434.m_LineHeight = i5435[6]
  i5434.m_AscentLine = i5435[7]
  i5434.m_CapLine = i5435[8]
  i5434.m_MeanLine = i5435[9]
  i5434.m_Baseline = i5435[10]
  i5434.m_DescentLine = i5435[11]
  i5434.m_SuperscriptOffset = i5435[12]
  i5434.m_SuperscriptSize = i5435[13]
  i5434.m_SubscriptOffset = i5435[14]
  i5434.m_SubscriptSize = i5435[15]
  i5434.m_UnderlineOffset = i5435[16]
  i5434.m_UnderlineThickness = i5435[17]
  i5434.m_StrikethroughOffset = i5435[18]
  i5434.m_StrikethroughThickness = i5435[19]
  i5434.m_TabWidth = i5435[20]
  return i5434
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i5438 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i5439 = data
  i5438.m_Index = i5439[0]
  i5438.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i5439[1], i5438.m_Metrics)
  i5438.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i5439[2], i5438.m_GlyphRect)
  i5438.m_Scale = i5439[3]
  i5438.m_AtlasIndex = i5439[4]
  i5438.m_ClassDefinitionType = i5439[5]
  return i5438
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i5440 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i5441 = data
  i5440.m_Width = i5441[0]
  i5440.m_Height = i5441[1]
  i5440.m_HorizontalBearingX = i5441[2]
  i5440.m_HorizontalBearingY = i5441[3]
  i5440.m_HorizontalAdvance = i5441[4]
  return i5440
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i5442 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i5443 = data
  i5442.m_X = i5443[0]
  i5442.m_Y = i5443[1]
  i5442.m_Width = i5443[2]
  i5442.m_Height = i5443[3]
  return i5442
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i5446 = root || request.c( 'TMPro.TMP_Character' )
  var i5447 = data
  i5446.m_ElementType = i5447[0]
  i5446.m_Unicode = i5447[1]
  i5446.m_GlyphIndex = i5447[2]
  i5446.m_Scale = i5447[3]
  return i5446
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i5452 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i5453 = data
  i5452.Name = i5453[0]
  i5452.PointSize = i5453[1]
  i5452.Scale = i5453[2]
  i5452.CharacterCount = i5453[3]
  i5452.LineHeight = i5453[4]
  i5452.Baseline = i5453[5]
  i5452.Ascender = i5453[6]
  i5452.CapHeight = i5453[7]
  i5452.Descender = i5453[8]
  i5452.CenterLine = i5453[9]
  i5452.SuperscriptOffset = i5453[10]
  i5452.SubscriptOffset = i5453[11]
  i5452.SubSize = i5453[12]
  i5452.Underline = i5453[13]
  i5452.UnderlineThickness = i5453[14]
  i5452.strikethrough = i5453[15]
  i5452.strikethroughThickness = i5453[16]
  i5452.TabWidth = i5453[17]
  i5452.Padding = i5453[18]
  i5452.AtlasWidth = i5453[19]
  i5452.AtlasHeight = i5453[20]
  return i5452
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i5456 = root || request.c( 'TMPro.TMP_Glyph' )
  var i5457 = data
  i5456.id = i5457[0]
  i5456.x = i5457[1]
  i5456.y = i5457[2]
  i5456.width = i5457[3]
  i5456.height = i5457[4]
  i5456.xOffset = i5457[5]
  i5456.yOffset = i5457[6]
  i5456.xAdvance = i5457[7]
  i5456.scale = i5457[8]
  return i5456
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i5458 = root || request.c( 'TMPro.KerningTable' )
  var i5459 = data
  var i5461 = i5459[0]
  var i5460 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i5461.length; i += 1) {
    i5460.add(request.d('TMPro.KerningPair', i5461[i + 0]));
  }
  i5458.kerningPairs = i5460
  return i5458
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i5464 = root || request.c( 'TMPro.KerningPair' )
  var i5465 = data
  i5464.xOffset = i5465[0]
  i5464.m_FirstGlyph = i5465[1]
  i5464.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i5465[2], i5464.m_FirstGlyphAdjustments)
  i5464.m_SecondGlyph = i5465[3]
  i5464.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i5465[4], i5464.m_SecondGlyphAdjustments)
  i5464.m_IgnoreSpacingAdjustments = !!i5465[5]
  return i5464
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i5466 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i5467 = data
  var i5469 = i5467[0]
  var i5468 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i5469.length; i += 1) {
    i5468.add(request.d('TMPro.TMP_GlyphPairAdjustmentRecord', i5469[i + 0]));
  }
  i5466.m_GlyphPairAdjustmentRecords = i5468
  return i5466
}

Deserializers["TMPro.TMP_GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i5472 = root || request.c( 'TMPro.TMP_GlyphPairAdjustmentRecord' )
  var i5473 = data
  i5472.m_FirstAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i5473[0], i5472.m_FirstAdjustmentRecord)
  i5472.m_SecondAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i5473[1], i5472.m_SecondAdjustmentRecord)
  i5472.m_FeatureLookupFlags = i5473[2]
  return i5472
}

Deserializers["TMPro.TMP_GlyphAdjustmentRecord"] = function (request, data, root) {
  var i5474 = root || request.c( 'TMPro.TMP_GlyphAdjustmentRecord' )
  var i5475 = data
  i5474.m_GlyphIndex = i5475[0]
  i5474.m_GlyphValueRecord = request.d('TMPro.TMP_GlyphValueRecord', i5475[1], i5474.m_GlyphValueRecord)
  return i5474
}

Deserializers["TMPro.TMP_GlyphValueRecord"] = function (request, data, root) {
  var i5476 = root || request.c( 'TMPro.TMP_GlyphValueRecord' )
  var i5477 = data
  i5476.m_XPlacement = i5477[0]
  i5476.m_YPlacement = i5477[1]
  i5476.m_XAdvance = i5477[2]
  i5476.m_YAdvance = i5477[3]
  return i5476
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i5480 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i5481 = data
  i5480.sourceFontFileName = i5481[0]
  i5480.sourceFontFileGUID = i5481[1]
  i5480.pointSizeSamplingMode = i5481[2]
  i5480.pointSize = i5481[3]
  i5480.padding = i5481[4]
  i5480.packingMode = i5481[5]
  i5480.atlasWidth = i5481[6]
  i5480.atlasHeight = i5481[7]
  i5480.characterSetSelectionMode = i5481[8]
  i5480.characterSequence = i5481[9]
  i5480.referencedFontAssetGUID = i5481[10]
  i5480.referencedTextAssetGUID = i5481[11]
  i5480.fontStyle = i5481[12]
  i5480.fontStyleModifier = i5481[13]
  i5480.renderMode = i5481[14]
  i5480.includeFontFeatures = !!i5481[15]
  return i5480
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i5484 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i5485 = data
  request.r(i5485[0], i5485[1], 0, i5484, 'regularTypeface')
  request.r(i5485[2], i5485[3], 0, i5484, 'italicTypeface')
  return i5484
}

Deserializers["UnityEngine.InputSystem.InputActionAsset"] = function (request, data, root) {
  var i5486 = root || request.c( 'UnityEngine.InputSystem.InputActionAsset' )
  var i5487 = data
  var i5489 = i5487[0]
  var i5488 = []
  for(var i = 0; i < i5489.length; i += 1) {
    i5488.push( request.d('UnityEngine.InputSystem.InputActionMap', i5489[i + 0]) );
  }
  i5486.m_ActionMaps = i5488
  var i5491 = i5487[1]
  var i5490 = []
  for(var i = 0; i < i5491.length; i += 1) {
    i5490.push( request.d('UnityEngine.InputSystem.InputControlScheme', i5491[i + 0]) );
  }
  i5486.m_ControlSchemes = i5490
  i5486.m_IsProjectWide = !!i5487[2]
  return i5486
}

Deserializers["UnityEngine.InputSystem.InputActionMap"] = function (request, data, root) {
  var i5494 = root || request.c( 'UnityEngine.InputSystem.InputActionMap' )
  var i5495 = data
  i5494.m_Name = i5495[0]
  i5494.m_Id = i5495[1]
  request.r(i5495[2], i5495[3], 0, i5494, 'm_Asset')
  var i5497 = i5495[4]
  var i5496 = []
  for(var i = 0; i < i5497.length; i += 1) {
    i5496.push( request.d('UnityEngine.InputSystem.InputAction', i5497[i + 0]) );
  }
  i5494.m_Actions = i5496
  var i5499 = i5495[5]
  var i5498 = []
  for(var i = 0; i < i5499.length; i += 1) {
    i5498.push( request.d('UnityEngine.InputSystem.InputBinding', i5499[i + 0]) );
  }
  i5494.m_Bindings = i5498
  return i5494
}

Deserializers["UnityEngine.InputSystem.InputAction"] = function (request, data, root) {
  var i5502 = root || request.c( 'UnityEngine.InputSystem.InputAction' )
  var i5503 = data
  i5502.m_Name = i5503[0]
  i5502.m_Type = i5503[1]
  i5502.m_ExpectedControlType = i5503[2]
  i5502.m_Id = i5503[3]
  i5502.m_Processors = i5503[4]
  i5502.m_Interactions = i5503[5]
  var i5505 = i5503[6]
  var i5504 = []
  for(var i = 0; i < i5505.length; i += 1) {
    i5504.push( request.d('UnityEngine.InputSystem.InputBinding', i5505[i + 0]) );
  }
  i5502.m_SingletonActionBindings = i5504
  i5502.m_Flags = i5503[7]
  return i5502
}

Deserializers["UnityEngine.InputSystem.InputBinding"] = function (request, data, root) {
  var i5508 = root || request.c( 'UnityEngine.InputSystem.InputBinding' )
  var i5509 = data
  i5508.m_Name = i5509[0]
  i5508.m_Id = i5509[1]
  i5508.m_Path = i5509[2]
  i5508.m_Interactions = i5509[3]
  i5508.m_Processors = i5509[4]
  i5508.m_Groups = i5509[5]
  i5508.m_Action = i5509[6]
  i5508.m_Flags = i5509[7]
  return i5508
}

Deserializers["UnityEngine.InputSystem.InputControlScheme"] = function (request, data, root) {
  var i5512 = root || request.c( 'UnityEngine.InputSystem.InputControlScheme' )
  var i5513 = data
  i5512.m_Name = i5513[0]
  i5512.m_BindingGroup = i5513[1]
  var i5515 = i5513[2]
  var i5514 = []
  for(var i = 0; i < i5515.length; i += 1) {
    i5514.push( request.d('UnityEngine.InputSystem.InputControlScheme+DeviceRequirement', i5515[i + 0]) );
  }
  i5512.m_DeviceRequirements = i5514
  return i5512
}

Deserializers["UnityEngine.InputSystem.InputControlScheme+DeviceRequirement"] = function (request, data, root) {
  var i5518 = root || request.c( 'UnityEngine.InputSystem.InputControlScheme+DeviceRequirement' )
  var i5519 = data
  i5518.m_ControlPath = i5519[0]
  i5518.m_Flags = i5519[1]
  return i5518
}

Deserializers["UnityEngine.InputSystem.InputActionReference"] = function (request, data, root) {
  var i5520 = root || request.c( 'UnityEngine.InputSystem.InputActionReference' )
  var i5521 = data
  request.r(i5521[0], i5521[1], 0, i5520, 'm_Asset')
  i5520.m_ActionId = i5521[2]
  return i5520
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i5522 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i5523 = data
  i5522.useSafeMode = !!i5523[0]
  i5522.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i5523[1], i5522.safeModeOptions)
  i5522.timeScale = i5523[2]
  i5522.unscaledTimeScale = i5523[3]
  i5522.useSmoothDeltaTime = !!i5523[4]
  i5522.maxSmoothUnscaledTime = i5523[5]
  i5522.rewindCallbackMode = i5523[6]
  i5522.showUnityEditorReport = !!i5523[7]
  i5522.logBehaviour = i5523[8]
  i5522.drawGizmos = !!i5523[9]
  i5522.defaultRecyclable = !!i5523[10]
  i5522.defaultAutoPlay = i5523[11]
  i5522.defaultUpdateType = i5523[12]
  i5522.defaultTimeScaleIndependent = !!i5523[13]
  i5522.defaultEaseType = i5523[14]
  i5522.defaultEaseOvershootOrAmplitude = i5523[15]
  i5522.defaultEasePeriod = i5523[16]
  i5522.defaultAutoKill = !!i5523[17]
  i5522.defaultLoopType = i5523[18]
  i5522.debugMode = !!i5523[19]
  i5522.debugStoreTargetId = !!i5523[20]
  i5522.showPreviewPanel = !!i5523[21]
  i5522.storeSettingsLocation = i5523[22]
  i5522.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i5523[23], i5522.modules)
  i5522.createASMDEF = !!i5523[24]
  i5522.showPlayingTweens = !!i5523[25]
  i5522.showPausedTweens = !!i5523[26]
  return i5522
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i5524 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i5525 = data
  i5524.logBehaviour = i5525[0]
  i5524.nestedTweenFailureBehaviour = i5525[1]
  return i5524
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i5526 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i5527 = data
  i5526.showPanel = !!i5527[0]
  i5526.audioEnabled = !!i5527[1]
  i5526.physicsEnabled = !!i5527[2]
  i5526.physics2DEnabled = !!i5527[3]
  i5526.spriteEnabled = !!i5527[4]
  i5526.uiEnabled = !!i5527[5]
  i5526.textMeshProEnabled = !!i5527[6]
  i5526.tk2DEnabled = !!i5527[7]
  i5526.deAudioEnabled = !!i5527[8]
  i5526.deUnityExtendedEnabled = !!i5527[9]
  i5526.epoOutlineEnabled = !!i5527[10]
  return i5526
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i5528 = root || request.c( 'TMPro.TMP_Settings' )
  var i5529 = data
  i5528.m_enableWordWrapping = !!i5529[0]
  i5528.m_enableKerning = !!i5529[1]
  i5528.m_enableExtraPadding = !!i5529[2]
  i5528.m_enableTintAllSprites = !!i5529[3]
  i5528.m_enableParseEscapeCharacters = !!i5529[4]
  i5528.m_EnableRaycastTarget = !!i5529[5]
  i5528.m_GetFontFeaturesAtRuntime = !!i5529[6]
  i5528.m_missingGlyphCharacter = i5529[7]
  i5528.m_warningsDisabled = !!i5529[8]
  request.r(i5529[9], i5529[10], 0, i5528, 'm_defaultFontAsset')
  i5528.m_defaultFontAssetPath = i5529[11]
  i5528.m_defaultFontSize = i5529[12]
  i5528.m_defaultAutoSizeMinRatio = i5529[13]
  i5528.m_defaultAutoSizeMaxRatio = i5529[14]
  i5528.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i5529[15], i5529[16] )
  i5528.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i5529[17], i5529[18] )
  i5528.m_autoSizeTextContainer = !!i5529[19]
  i5528.m_IsTextObjectScaleStatic = !!i5529[20]
  var i5531 = i5529[21]
  var i5530 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i5531.length; i += 2) {
  request.r(i5531[i + 0], i5531[i + 1], 1, i5530, '')
  }
  i5528.m_fallbackFontAssets = i5530
  i5528.m_matchMaterialPreset = !!i5529[22]
  request.r(i5529[23], i5529[24], 0, i5528, 'm_defaultSpriteAsset')
  i5528.m_defaultSpriteAssetPath = i5529[25]
  i5528.m_enableEmojiSupport = !!i5529[26]
  i5528.m_MissingCharacterSpriteUnicode = i5529[27]
  i5528.m_defaultColorGradientPresetsPath = i5529[28]
  request.r(i5529[29], i5529[30], 0, i5528, 'm_defaultStyleSheet')
  i5528.m_StyleSheetsResourcePath = i5529[31]
  request.r(i5529[32], i5529[33], 0, i5528, 'm_leadingCharacters')
  request.r(i5529[34], i5529[35], 0, i5528, 'm_followingCharacters')
  i5528.m_UseModernHangulLineBreakingRules = !!i5529[36]
  return i5528
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i5532 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i5533 = data
  request.r(i5533[0], i5533[1], 0, i5532, 'spriteSheet')
  var i5535 = i5533[2]
  var i5534 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i5535.length; i += 1) {
    i5534.add(request.d('TMPro.TMP_Sprite', i5535[i + 0]));
  }
  i5532.spriteInfoList = i5534
  var i5537 = i5533[3]
  var i5536 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i5537.length; i += 2) {
  request.r(i5537[i + 0], i5537[i + 1], 1, i5536, '')
  }
  i5532.fallbackSpriteAssets = i5536
  i5532.hashCode = i5533[4]
  request.r(i5533[5], i5533[6], 0, i5532, 'material')
  i5532.materialHashCode = i5533[7]
  i5532.m_Version = i5533[8]
  i5532.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i5533[9], i5532.m_FaceInfo)
  var i5539 = i5533[10]
  var i5538 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i5539.length; i += 1) {
    i5538.add(request.d('TMPro.TMP_SpriteCharacter', i5539[i + 0]));
  }
  i5532.m_SpriteCharacterTable = i5538
  var i5541 = i5533[11]
  var i5540 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i5541.length; i += 1) {
    i5540.add(request.d('TMPro.TMP_SpriteGlyph', i5541[i + 0]));
  }
  i5532.m_SpriteGlyphTable = i5540
  return i5532
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i5544 = root || request.c( 'TMPro.TMP_Sprite' )
  var i5545 = data
  i5544.name = i5545[0]
  i5544.hashCode = i5545[1]
  i5544.unicode = i5545[2]
  i5544.pivot = new pc.Vec2( i5545[3], i5545[4] )
  request.r(i5545[5], i5545[6], 0, i5544, 'sprite')
  i5544.id = i5545[7]
  i5544.x = i5545[8]
  i5544.y = i5545[9]
  i5544.width = i5545[10]
  i5544.height = i5545[11]
  i5544.xOffset = i5545[12]
  i5544.yOffset = i5545[13]
  i5544.xAdvance = i5545[14]
  i5544.scale = i5545[15]
  return i5544
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i5550 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i5551 = data
  i5550.m_Name = i5551[0]
  i5550.m_HashCode = i5551[1]
  i5550.m_ElementType = i5551[2]
  i5550.m_Unicode = i5551[3]
  i5550.m_GlyphIndex = i5551[4]
  i5550.m_Scale = i5551[5]
  return i5550
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i5554 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i5555 = data
  request.r(i5555[0], i5555[1], 0, i5554, 'sprite')
  i5554.m_Index = i5555[2]
  i5554.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i5555[3], i5554.m_Metrics)
  i5554.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i5555[4], i5554.m_GlyphRect)
  i5554.m_Scale = i5555[5]
  i5554.m_AtlasIndex = i5555[6]
  i5554.m_ClassDefinitionType = i5555[7]
  return i5554
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i5556 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i5557 = data
  var i5559 = i5557[0]
  var i5558 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i5559.length; i += 1) {
    i5558.add(request.d('TMPro.TMP_Style', i5559[i + 0]));
  }
  i5556.m_StyleList = i5558
  return i5556
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i5562 = root || request.c( 'TMPro.TMP_Style' )
  var i5563 = data
  i5562.m_Name = i5563[0]
  i5562.m_HashCode = i5563[1]
  i5562.m_OpeningDefinition = i5563[2]
  i5562.m_ClosingDefinition = i5563[3]
  i5562.m_OpeningTagArray = i5563[4]
  i5562.m_ClosingTagArray = i5563[5]
  i5562.m_OpeningTagUnicodeArray = i5563[6]
  i5562.m_ClosingTagUnicodeArray = i5563[7]
  return i5562
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i5564 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i5565 = data
  var i5567 = i5565[0]
  var i5566 = []
  for(var i = 0; i < i5567.length; i += 1) {
    i5566.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i5567[i + 0]) );
  }
  i5564.files = i5566
  i5564.componentToPrefabIds = i5565[1]
  return i5564
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i5570 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i5571 = data
  i5570.path = i5571[0]
  request.r(i5571[1], i5571[2], 0, i5570, 'unityObject')
  return i5570
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i5572 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i5573 = data
  var i5575 = i5573[0]
  var i5574 = []
  for(var i = 0; i < i5575.length; i += 1) {
    i5574.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i5575[i + 0]) );
  }
  i5572.scriptsExecutionOrder = i5574
  var i5577 = i5573[1]
  var i5576 = []
  for(var i = 0; i < i5577.length; i += 1) {
    i5576.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i5577[i + 0]) );
  }
  i5572.sortingLayers = i5576
  var i5579 = i5573[2]
  var i5578 = []
  for(var i = 0; i < i5579.length; i += 1) {
    i5578.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i5579[i + 0]) );
  }
  i5572.cullingLayers = i5578
  i5572.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i5573[3], i5572.timeSettings)
  i5572.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i5573[4], i5572.physicsSettings)
  i5572.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i5573[5], i5572.physics2DSettings)
  i5572.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i5573[6], i5572.qualitySettings)
  i5572.enableRealtimeShadows = !!i5573[7]
  i5572.enableAutoInstancing = !!i5573[8]
  i5572.enableStaticBatching = !!i5573[9]
  i5572.enableDynamicBatching = !!i5573[10]
  i5572.usePreservativeDynamicBatching = !!i5573[11]
  i5572.lightmapEncodingQuality = i5573[12]
  i5572.desiredColorSpace = i5573[13]
  var i5581 = i5573[14]
  var i5580 = []
  for(var i = 0; i < i5581.length; i += 1) {
    i5580.push( i5581[i + 0] );
  }
  i5572.allTags = i5580
  return i5572
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i5584 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i5585 = data
  i5584.name = i5585[0]
  i5584.value = i5585[1]
  return i5584
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i5588 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i5589 = data
  i5588.id = i5589[0]
  i5588.name = i5589[1]
  i5588.value = i5589[2]
  return i5588
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i5592 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i5593 = data
  i5592.id = i5593[0]
  i5592.name = i5593[1]
  return i5592
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i5594 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i5595 = data
  i5594.fixedDeltaTime = i5595[0]
  i5594.maximumDeltaTime = i5595[1]
  i5594.timeScale = i5595[2]
  i5594.maximumParticleTimestep = i5595[3]
  return i5594
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i5596 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i5597 = data
  i5596.gravity = new pc.Vec3( i5597[0], i5597[1], i5597[2] )
  i5596.defaultSolverIterations = i5597[3]
  i5596.bounceThreshold = i5597[4]
  i5596.autoSyncTransforms = !!i5597[5]
  i5596.autoSimulation = !!i5597[6]
  var i5599 = i5597[7]
  var i5598 = []
  for(var i = 0; i < i5599.length; i += 1) {
    i5598.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i5599[i + 0]) );
  }
  i5596.collisionMatrix = i5598
  return i5596
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i5602 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i5603 = data
  i5602.enabled = !!i5603[0]
  i5602.layerId = i5603[1]
  i5602.otherLayerId = i5603[2]
  return i5602
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i5604 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i5605 = data
  request.r(i5605[0], i5605[1], 0, i5604, 'material')
  i5604.gravity = new pc.Vec2( i5605[2], i5605[3] )
  i5604.positionIterations = i5605[4]
  i5604.velocityIterations = i5605[5]
  i5604.velocityThreshold = i5605[6]
  i5604.maxLinearCorrection = i5605[7]
  i5604.maxAngularCorrection = i5605[8]
  i5604.maxTranslationSpeed = i5605[9]
  i5604.maxRotationSpeed = i5605[10]
  i5604.baumgarteScale = i5605[11]
  i5604.baumgarteTOIScale = i5605[12]
  i5604.timeToSleep = i5605[13]
  i5604.linearSleepTolerance = i5605[14]
  i5604.angularSleepTolerance = i5605[15]
  i5604.defaultContactOffset = i5605[16]
  i5604.autoSimulation = !!i5605[17]
  i5604.queriesHitTriggers = !!i5605[18]
  i5604.queriesStartInColliders = !!i5605[19]
  i5604.callbacksOnDisable = !!i5605[20]
  i5604.reuseCollisionCallbacks = !!i5605[21]
  i5604.autoSyncTransforms = !!i5605[22]
  var i5607 = i5605[23]
  var i5606 = []
  for(var i = 0; i < i5607.length; i += 1) {
    i5606.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i5607[i + 0]) );
  }
  i5604.collisionMatrix = i5606
  return i5604
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i5610 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i5611 = data
  i5610.enabled = !!i5611[0]
  i5610.layerId = i5611[1]
  i5610.otherLayerId = i5611[2]
  return i5610
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i5612 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i5613 = data
  var i5615 = i5613[0]
  var i5614 = []
  for(var i = 0; i < i5615.length; i += 1) {
    i5614.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i5615[i + 0]) );
  }
  i5612.qualityLevels = i5614
  var i5617 = i5613[1]
  var i5616 = []
  for(var i = 0; i < i5617.length; i += 1) {
    i5616.push( i5617[i + 0] );
  }
  i5612.names = i5616
  i5612.shadows = i5613[2]
  i5612.anisotropicFiltering = i5613[3]
  i5612.antiAliasing = i5613[4]
  i5612.lodBias = i5613[5]
  i5612.shadowCascades = i5613[6]
  i5612.shadowDistance = i5613[7]
  i5612.shadowmaskMode = i5613[8]
  i5612.shadowProjection = i5613[9]
  i5612.shadowResolution = i5613[10]
  i5612.softParticles = !!i5613[11]
  i5612.softVegetation = !!i5613[12]
  i5612.activeColorSpace = i5613[13]
  i5612.desiredColorSpace = i5613[14]
  i5612.masterTextureLimit = i5613[15]
  i5612.maxQueuedFrames = i5613[16]
  i5612.particleRaycastBudget = i5613[17]
  i5612.pixelLightCount = i5613[18]
  i5612.realtimeReflectionProbes = !!i5613[19]
  i5612.shadowCascade2Split = i5613[20]
  i5612.shadowCascade4Split = new pc.Vec3( i5613[21], i5613[22], i5613[23] )
  i5612.streamingMipmapsActive = !!i5613[24]
  i5612.vSyncCount = i5613[25]
  i5612.asyncUploadBufferSize = i5613[26]
  i5612.asyncUploadTimeSlice = i5613[27]
  i5612.billboardsFaceCameraPosition = !!i5613[28]
  i5612.shadowNearPlaneOffset = i5613[29]
  i5612.streamingMipmapsMemoryBudget = i5613[30]
  i5612.maximumLODLevel = i5613[31]
  i5612.streamingMipmapsAddAllCameras = !!i5613[32]
  i5612.streamingMipmapsMaxLevelReduction = i5613[33]
  i5612.streamingMipmapsRenderersPerFrame = i5613[34]
  i5612.resolutionScalingFixedDPIFactor = i5613[35]
  i5612.streamingMipmapsMaxFileIORequests = i5613[36]
  i5612.currentQualityLevel = i5613[37]
  return i5612
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar"] = function (request, data, root) {
  var i5620 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar' )
  var i5621 = data
  i5620.name = i5621[0]
  var i5623 = i5621[1]
  var i5622 = []
  for(var i = 0; i < i5623.length; i += 1) {
    i5622.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair', i5623[i + 0]) );
  }
  i5620.tos = i5622
  var i5625 = i5621[2]
  var i5624 = []
  for(var i = 0; i < i5625.length; i += 1) {
    i5624.push( i5625[i + 0] );
  }
  i5620.constant = i5624
  i5620.isValid = !!i5621[3]
  i5620.isHuman = !!i5621[4]
  i5620.hasRootMotion = !!i5621[5]
  return i5620
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair"] = function (request, data, root) {
  var i5628 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair' )
  var i5629 = data
  i5628.hash = i5629[0]
  i5628.path = i5629[1]
  return i5628
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i5632 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i5633 = data
  i5632.weight = i5633[0]
  i5632.vertices = i5633[1]
  i5632.normals = i5633[2]
  i5632.tangents = i5633[3]
  return i5632
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+RenderObjectsSettings"] = function (request, data, root) {
  var i5634 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+RenderObjectsSettings' )
  var i5635 = data
  i5634.Event = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i5635[0], i5634.Event)
  i5634.filterSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+FilterSettings', i5635[1], i5634.filterSettings)
  i5634.overrideMaterialId = i5635[2]
  i5634.overrideMaterialPassIndex = i5635[3]
  i5634.overrideShaderId = i5635[4]
  i5634.overrideShaderPassIndex = i5635[5]
  i5634.overrideMode = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i5635[6], i5634.overrideMode)
  i5634.overrideDepthState = !!i5635[7]
  i5634.depthCompareFunction = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i5635[8], i5634.depthCompareFunction)
  i5634.enableWrite = !!i5635[9]
  i5634.stencilSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.StencilStateData', i5635[10], i5634.stencilSettings)
  i5634.cameraSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+CustomCameraSettings', i5635[11], i5634.cameraSettings)
  return i5634
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i5636 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i5637 = data
  i5636.xPlacement = i5637[0]
  i5636.yPlacement = i5637[1]
  i5636.xAdvance = i5637[2]
  i5636.yAdvance = i5637[3]
  return i5636
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.EnumDescription"] = function (request, data, root) {
  var i5638 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.EnumDescription' )
  var i5639 = data
  i5638.Value = i5639[0]
  return i5638
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+FilterSettings"] = function (request, data, root) {
  var i5640 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+FilterSettings' )
  var i5641 = data
  i5640.RenderQueueType = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i5641[0], i5640.RenderQueueType)
  i5640.LayerMask = i5641[1]
  var i5643 = i5641[2]
  var i5642 = []
  for(var i = 0; i < i5643.length; i += 1) {
    i5642.push( i5643[i + 0] );
  }
  i5640.PassNames = i5642
  return i5640
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.StencilStateData"] = function (request, data, root) {
  var i5644 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.StencilStateData' )
  var i5645 = data
  i5644.overrideStencilState = !!i5645[0]
  i5644.stencilReference = i5645[1]
  i5644.stencilCompareFunctionValue = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i5645[2], i5644.stencilCompareFunctionValue)
  i5644.passOperationValue = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i5645[3], i5644.passOperationValue)
  i5644.failOperationValue = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i5645[4], i5644.failOperationValue)
  i5644.zFailOperationValue = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i5645[5], i5644.zFailOperationValue)
  return i5644
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+CustomCameraSettings"] = function (request, data, root) {
  var i5646 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+CustomCameraSettings' )
  var i5647 = data
  i5646.overrideCamera = !!i5647[0]
  i5646.restoreCamera = !!i5647[1]
  i5646.offset = new pc.Vec4( i5647[2], i5647[3], i5647[4], i5647[5] )
  i5646.cameraFieldOfView = i5647[6]
  return i5646
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Textures.Cubemap":{"name":0,"atlasId":1,"mipmapCount":2,"hdr":3,"size":4,"anisoLevel":5,"filterMode":6,"rects":7,"wrapU":8,"wrapV":9},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.Light":{"type":0,"color":1,"cullingMask":5,"intensity":6,"range":7,"spotAngle":8,"shadows":9,"shadowNormalBias":10,"shadowBias":11,"shadowStrength":12,"shadowResolution":13,"lightmapBakeType":14,"renderMode":15,"cookie":16,"cookieSize":18,"shadowNearPlane":19,"occlusionMaskChannel":20,"isBaked":21,"mixedLightingMode":22,"enabled":23},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody":{"mass":0,"drag":1,"angularDrag":2,"useGravity":3,"isKinematic":4,"constraints":5,"maxAngularVelocity":6,"collisionDetectionMode":7,"interpolation":8},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.UniversalRenderPipelineAsset":{"AdditionalLightsRenderingMode":0,"LightRenderingMode":1,"MainLightRenderingModeValue":2,"SupportsMainLightShadows":3,"MixedLightingSupported":4,"MainLightShadowmapResolutionValue":5,"SupportsSoftShadows":6,"SoftShadowQualityValue":7,"ShadowDistance":8,"ShadowCascadeCount":9,"Cascade2Split":10,"Cascade3Split":11,"Cascade4Split":13,"CascadeBorder":16,"ShadowDepthBias":17,"ShadowNormalBias":18,"RequireDepthTexture":19,"RequireOpaqueTexture":20,"scriptableRendererData":21},"Luna.Unity.DTO.UnityEngine.Assets.LightRenderingMode":{"Disabled":0,"PerVertex":1,"PerPixel":2},"Luna.Unity.DTO.UnityEngine.Assets.ScriptableRendererData":{"opaqueLayerMask":0,"transparentLayerMask":1,"RenderObjectsFeatures":2,"name":3},"Luna.Unity.DTO.UnityEngine.Assets.RenderObjects":{"settings":0,"name":1,"typeName":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar":{"name":0,"tos":1,"constant":2,"isValid":3,"isHuman":4,"hasRootMotion":5},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair":{"hash":0,"path":1},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3},"Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+RenderObjectsSettings":{"Event":0,"filterSettings":1,"overrideMaterialId":2,"overrideMaterialPassIndex":3,"overrideShaderId":4,"overrideShaderPassIndex":5,"overrideMode":6,"overrideDepthState":7,"depthCompareFunction":8,"enableWrite":9,"stencilSettings":10,"cameraSettings":11},"Luna.Unity.DTO.UnityEngine.Assets.EnumDescription":{"Value":0},"Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+FilterSettings":{"RenderQueueType":0,"LayerMask":1,"PassNames":2},"Luna.Unity.DTO.UnityEngine.Assets.StencilStateData":{"overrideStencilState":0,"stencilReference":1,"stencilCompareFunctionValue":2,"passOperationValue":3,"failOperationValue":4,"zFailOperationValue":5},"Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+CustomCameraSettings":{"overrideCamera":0,"restoreCamera":1,"offset":2,"cameraFieldOfView":6}}

Deserializers.requiredComponents = {"62":[63],"64":[63],"65":[63],"66":[63],"67":[63],"68":[63],"69":[23],"70":[6],"71":[36],"72":[36],"73":[36],"74":[36],"75":[36],"76":[36],"77":[36],"78":[79],"80":[79],"81":[79],"82":[79],"83":[79],"84":[79],"85":[79],"86":[79],"87":[79],"88":[79],"89":[79],"90":[79],"91":[79],"92":[6],"93":[26],"94":[95],"96":[95],"40":[25],"97":[25],"98":[6],"9":[6],"11":[10],"99":[25],"100":[25],"42":[40],"45":[44,25],"101":[25],"41":[40],"102":[25],"103":[25],"104":[25],"105":[25],"106":[25],"107":[25],"108":[25],"109":[25],"110":[25],"111":[44,25],"112":[25],"113":[25],"114":[25],"115":[25],"116":[44,25],"117":[25],"118":[47],"119":[47],"120":[47],"121":[47],"122":[6],"123":[6],"48":[47],"124":[40],"125":[25],"20":[26,25],"46":[25,44],"126":[25],"127":[44,25],"128":[26],"129":[44,25],"130":[25]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Transform","UnityEngine.SpriteRenderer","UnityEngine.Sprite","UnityEngine.Material","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.MonoBehaviour","UnityEngine.Rendering.Universal.UniversalAdditionalCameraData","UnityEngine.Light","UnityEngine.Rendering.Universal.UniversalAdditionalLightData","UnityEngine.Rendering.Volume","UnityEngine.Rendering.VolumeProfile","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","UnityEngine.Avatar","InterestObj","UnityEngine.BoxCollider","Chest","TMPro.TextMeshPro","UnityEngine.AudioSource","UnityEngine.AudioClip","UnityEngine.SkinnedMeshRenderer","UnityEngine.Mesh","UnityEngine.RectTransform","UnityEngine.MeshRenderer","UnityEngine.EventSystems.UIBehaviour","TMPro.TMP_FontAsset","UnityEngine.MeshFilter","FishAnimations","CtaObject","BezierPathDrawer","UnityEngine.GameObject","Player","MainUI","UnityEngine.Rigidbody","Enemy","WayPoinChanger","BootStrap","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.UI.Button","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","TMPro.TextMeshProUGUI","UnityEngine.EventSystems.EventSystem","UnityEngine.InputSystem.UI.InputSystemUIInputModule","UnityEngine.InputSystem.InputActionAsset","UnityEngine.InputSystem.InputActionReference","UnityEngine.Cubemap","UnityEngine.Rendering.Universal.Tonemapping","UnityEngine.Rendering.Universal.Bloom","UnityEngine.Rendering.Universal.MotionBlur","UnityEngine.Rendering.Universal.Vignette","UnityEngine.Font","DG.Tweening.Core.DOTweenSettings","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.ConstantForce","UnityEngine.Joint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.FixedJoint","UnityEngine.CharacterJoint","UnityEngine.ConfigurableJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","UnityEngine.Rendering.UI.UIFoldout","UnityEngine.Experimental.Rendering.Universal.PixelPerfectCamera","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster","UnityEngine.InputSystem.UI.TrackedDeviceRaycaster","TMPro.TextContainer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text"]

Deserializers.unityVersion = "2022.3.22f1";

Deserializers.productName = "PlayableADS";

Deserializers.lunaInitializationTime = "07/06/2026 10:26:43";

Deserializers.lunaDaysRunning = "0.2";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "TZ_ADS";

Deserializers.lunaAppID = "27856";

Deserializers.projectId = "a5bf603ff57ffb742b4205beb72682d9";

Deserializers.packagesInfo = "com.unity.inputsystem: 1.19.0\ncom.unity.render-pipelines.universal: 17.3.0\ncom.unity.textmeshpro: 3.0.6\ncom.unity.timeline: 1.8.12\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "False";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "True";

Deserializers.runtimeAnalysisExcludedClassesCount = "1747";

Deserializers.runtimeAnalysisExcludedMethodsCount = "4446";

Deserializers.runtimeAnalysisExcludedModules = "physics2d, particle-system";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.Unity-Technologies.com.unity.template.urp-blank";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = true;

Deserializers.buildID = "8ad9d683-b840-4d32-ad05-bbc35310c8c5";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Rendering","DebugUpdater","RuntimeInit"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Sirenix","Utilities","UnityVersion","EnsureLoaded"],["Sirenix","Serialization","Utilities","UnityVersion","EnsureLoaded"],["Sirenix","Serialization","UnitySerializationInitializer","InitializeRuntime"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"]],[],[["UnityEngine","Experimental","Rendering","XRSystem","XRSystemInit"]],[["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

