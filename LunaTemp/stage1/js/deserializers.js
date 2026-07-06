var Deserializers = {}
Deserializers["UnityEngine.JointSpring"] = function (request, data, root) {
  var i704 = root || request.c( 'UnityEngine.JointSpring' )
  var i705 = data
  i704.spring = i705[0]
  i704.damper = i705[1]
  i704.targetPosition = i705[2]
  return i704
}

Deserializers["UnityEngine.JointMotor"] = function (request, data, root) {
  var i706 = root || request.c( 'UnityEngine.JointMotor' )
  var i707 = data
  i706.m_TargetVelocity = i707[0]
  i706.m_Force = i707[1]
  i706.m_FreeSpin = i707[2]
  return i706
}

Deserializers["UnityEngine.JointLimits"] = function (request, data, root) {
  var i708 = root || request.c( 'UnityEngine.JointLimits' )
  var i709 = data
  i708.m_Min = i709[0]
  i708.m_Max = i709[1]
  i708.m_Bounciness = i709[2]
  i708.m_BounceMinVelocity = i709[3]
  i708.m_ContactDistance = i709[4]
  i708.minBounce = i709[5]
  i708.maxBounce = i709[6]
  return i708
}

Deserializers["UnityEngine.JointDrive"] = function (request, data, root) {
  var i710 = root || request.c( 'UnityEngine.JointDrive' )
  var i711 = data
  i710.m_PositionSpring = i711[0]
  i710.m_PositionDamper = i711[1]
  i710.m_MaximumForce = i711[2]
  i710.m_UseAcceleration = i711[3]
  return i710
}

Deserializers["UnityEngine.SoftJointLimitSpring"] = function (request, data, root) {
  var i712 = root || request.c( 'UnityEngine.SoftJointLimitSpring' )
  var i713 = data
  i712.m_Spring = i713[0]
  i712.m_Damper = i713[1]
  return i712
}

Deserializers["UnityEngine.SoftJointLimit"] = function (request, data, root) {
  var i714 = root || request.c( 'UnityEngine.SoftJointLimit' )
  var i715 = data
  i714.m_Limit = i715[0]
  i714.m_Bounciness = i715[1]
  i714.m_ContactDistance = i715[2]
  return i714
}

Deserializers["UnityEngine.WheelFrictionCurve"] = function (request, data, root) {
  var i716 = root || request.c( 'UnityEngine.WheelFrictionCurve' )
  var i717 = data
  i716.m_ExtremumSlip = i717[0]
  i716.m_ExtremumValue = i717[1]
  i716.m_AsymptoteSlip = i717[2]
  i716.m_AsymptoteValue = i717[3]
  i716.m_Stiffness = i717[4]
  return i716
}

Deserializers["UnityEngine.JointAngleLimits2D"] = function (request, data, root) {
  var i718 = root || request.c( 'UnityEngine.JointAngleLimits2D' )
  var i719 = data
  i718.m_LowerAngle = i719[0]
  i718.m_UpperAngle = i719[1]
  return i718
}

Deserializers["UnityEngine.JointMotor2D"] = function (request, data, root) {
  var i720 = root || request.c( 'UnityEngine.JointMotor2D' )
  var i721 = data
  i720.m_MotorSpeed = i721[0]
  i720.m_MaximumMotorTorque = i721[1]
  return i720
}

Deserializers["UnityEngine.JointSuspension2D"] = function (request, data, root) {
  var i722 = root || request.c( 'UnityEngine.JointSuspension2D' )
  var i723 = data
  i722.m_DampingRatio = i723[0]
  i722.m_Frequency = i723[1]
  i722.m_Angle = i723[2]
  return i722
}

Deserializers["UnityEngine.JointTranslationLimits2D"] = function (request, data, root) {
  var i724 = root || request.c( 'UnityEngine.JointTranslationLimits2D' )
  var i725 = data
  i724.m_LowerTranslation = i725[0]
  i724.m_UpperTranslation = i725[1]
  return i724
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material"] = function (request, data, root) {
  var i726 = root || new pc.UnityMaterial()
  var i727 = data
  i726.name = i727[0]
  request.r(i727[1], i727[2], 0, i726, 'shader')
  i726.renderQueue = i727[3]
  i726.enableInstancing = !!i727[4]
  var i729 = i727[5]
  var i728 = []
  for(var i = 0; i < i729.length; i += 1) {
    i728.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter', i729[i + 0]) );
  }
  i726.floatParameters = i728
  var i731 = i727[6]
  var i730 = []
  for(var i = 0; i < i731.length; i += 1) {
    i730.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter', i731[i + 0]) );
  }
  i726.colorParameters = i730
  var i733 = i727[7]
  var i732 = []
  for(var i = 0; i < i733.length; i += 1) {
    i732.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter', i733[i + 0]) );
  }
  i726.vectorParameters = i732
  var i735 = i727[8]
  var i734 = []
  for(var i = 0; i < i735.length; i += 1) {
    i734.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter', i735[i + 0]) );
  }
  i726.textureParameters = i734
  var i737 = i727[9]
  var i736 = []
  for(var i = 0; i < i737.length; i += 1) {
    i736.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag', i737[i + 0]) );
  }
  i726.materialFlags = i736
  return i726
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter"] = function (request, data, root) {
  var i740 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter' )
  var i741 = data
  i740.name = i741[0]
  i740.value = i741[1]
  return i740
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter"] = function (request, data, root) {
  var i744 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter' )
  var i745 = data
  i744.name = i745[0]
  i744.value = new pc.Color(i745[1], i745[2], i745[3], i745[4])
  return i744
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter"] = function (request, data, root) {
  var i748 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter' )
  var i749 = data
  i748.name = i749[0]
  i748.value = new pc.Vec4( i749[1], i749[2], i749[3], i749[4] )
  return i748
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter"] = function (request, data, root) {
  var i752 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter' )
  var i753 = data
  i752.name = i753[0]
  request.r(i753[1], i753[2], 0, i752, 'value')
  return i752
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag"] = function (request, data, root) {
  var i756 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag' )
  var i757 = data
  i756.name = i757[0]
  i756.enabled = !!i757[1]
  return i756
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Texture2D"] = function (request, data, root) {
  var i758 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Texture2D' )
  var i759 = data
  i758.name = i759[0]
  i758.width = i759[1]
  i758.height = i759[2]
  i758.mipmapCount = i759[3]
  i758.anisoLevel = i759[4]
  i758.filterMode = i759[5]
  i758.hdr = !!i759[6]
  i758.format = i759[7]
  i758.wrapMode = i759[8]
  i758.alphaIsTransparency = !!i759[9]
  i758.alphaSource = i759[10]
  i758.graphicsFormat = i759[11]
  i758.sRGBTexture = !!i759[12]
  i758.desiredColorSpace = i759[13]
  i758.wrapU = i759[14]
  i758.wrapV = i759[15]
  return i758
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh"] = function (request, data, root) {
  var i760 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh' )
  var i761 = data
  i760.name = i761[0]
  i760.halfPrecision = !!i761[1]
  i760.useSimplification = !!i761[2]
  i760.useUInt32IndexFormat = !!i761[3]
  i760.vertexCount = i761[4]
  i760.aabb = i761[5]
  var i763 = i761[6]
  var i762 = []
  for(var i = 0; i < i763.length; i += 1) {
    i762.push( !!i763[i + 0] );
  }
  i760.streams = i762
  i760.vertices = i761[7]
  var i765 = i761[8]
  var i764 = []
  for(var i = 0; i < i765.length; i += 1) {
    i764.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh', i765[i + 0]) );
  }
  i760.subMeshes = i764
  var i767 = i761[9]
  var i766 = []
  for(var i = 0; i < i767.length; i += 16) {
    i766.push( new pc.Mat4().setData(i767[i + 0], i767[i + 1], i767[i + 2], i767[i + 3],  i767[i + 4], i767[i + 5], i767[i + 6], i767[i + 7],  i767[i + 8], i767[i + 9], i767[i + 10], i767[i + 11],  i767[i + 12], i767[i + 13], i767[i + 14], i767[i + 15]) );
  }
  i760.bindposes = i766
  var i769 = i761[10]
  var i768 = []
  for(var i = 0; i < i769.length; i += 1) {
    i768.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape', i769[i + 0]) );
  }
  i760.blendShapes = i768
  return i760
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh"] = function (request, data, root) {
  var i774 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh' )
  var i775 = data
  i774.triangles = i775[0]
  return i774
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape"] = function (request, data, root) {
  var i780 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape' )
  var i781 = data
  i780.name = i781[0]
  var i783 = i781[1]
  var i782 = []
  for(var i = 0; i < i783.length; i += 1) {
    i782.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame', i783[i + 0]) );
  }
  i780.frames = i782
  return i780
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Transform"] = function (request, data, root) {
  var i784 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Transform' )
  var i785 = data
  i784.position = new pc.Vec3( i785[0], i785[1], i785[2] )
  i784.scale = new pc.Vec3( i785[3], i785[4], i785[5] )
  i784.rotation = new pc.Quat(i785[6], i785[7], i785[8], i785[9])
  return i784
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer"] = function (request, data, root) {
  var i786 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer' )
  var i787 = data
  i786.color = new pc.Color(i787[0], i787[1], i787[2], i787[3])
  request.r(i787[4], i787[5], 0, i786, 'sprite')
  i786.flipX = !!i787[6]
  i786.flipY = !!i787[7]
  i786.drawMode = i787[8]
  i786.size = new pc.Vec2( i787[9], i787[10] )
  i786.tileMode = i787[11]
  i786.adaptiveModeThreshold = i787[12]
  i786.maskInteraction = i787[13]
  i786.spriteSortPoint = i787[14]
  i786.enabled = !!i787[15]
  request.r(i787[16], i787[17], 0, i786, 'sharedMaterial')
  var i789 = i787[18]
  var i788 = []
  for(var i = 0; i < i789.length; i += 2) {
  request.r(i789[i + 0], i789[i + 1], 2, i788, '')
  }
  i786.sharedMaterials = i788
  i786.receiveShadows = !!i787[19]
  i786.shadowCastingMode = i787[20]
  i786.sortingLayerID = i787[21]
  i786.sortingOrder = i787[22]
  i786.lightmapIndex = i787[23]
  i786.lightmapSceneIndex = i787[24]
  i786.lightmapScaleOffset = new pc.Vec4( i787[25], i787[26], i787[27], i787[28] )
  i786.lightProbeUsage = i787[29]
  i786.reflectionProbeUsage = i787[30]
  return i786
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.GameObject"] = function (request, data, root) {
  var i792 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.GameObject' )
  var i793 = data
  i792.name = i793[0]
  i792.tagId = i793[1]
  i792.enabled = !!i793[2]
  i792.isStatic = !!i793[3]
  i792.layer = i793[4]
  return i792
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Cubemap"] = function (request, data, root) {
  var i794 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Cubemap' )
  var i795 = data
  i794.name = i795[0]
  i794.atlasId = i795[1]
  i794.mipmapCount = i795[2]
  i794.hdr = !!i795[3]
  i794.size = i795[4]
  i794.anisoLevel = i795[5]
  i794.filterMode = i795[6]
  var i797 = i795[7]
  var i796 = []
  for(var i = 0; i < i797.length; i += 4) {
    i796.push( UnityEngine.Rect.MinMaxRect(i797[i + 0], i797[i + 1], i797[i + 2], i797[i + 3]) );
  }
  i794.rects = i796
  i794.wrapU = i795[8]
  i794.wrapV = i795[9]
  return i794
}

Deserializers["Luna.Unity.DTO.UnityEngine.Scene.Scene"] = function (request, data, root) {
  var i800 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Scene.Scene' )
  var i801 = data
  i800.name = i801[0]
  i800.index = i801[1]
  i800.startup = !!i801[2]
  return i800
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Camera"] = function (request, data, root) {
  var i802 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Camera' )
  var i803 = data
  i802.aspect = i803[0]
  i802.orthographic = !!i803[1]
  i802.orthographicSize = i803[2]
  i802.backgroundColor = new pc.Color(i803[3], i803[4], i803[5], i803[6])
  i802.nearClipPlane = i803[7]
  i802.farClipPlane = i803[8]
  i802.fieldOfView = i803[9]
  i802.depth = i803[10]
  i802.clearFlags = i803[11]
  i802.cullingMask = i803[12]
  i802.rect = i803[13]
  request.r(i803[14], i803[15], 0, i802, 'targetTexture')
  i802.usePhysicalProperties = !!i803[16]
  i802.focalLength = i803[17]
  i802.sensorSize = new pc.Vec2( i803[18], i803[19] )
  i802.lensShift = new pc.Vec2( i803[20], i803[21] )
  i802.gateFit = i803[22]
  i802.commandBufferCount = i803[23]
  i802.cameraType = i803[24]
  i802.enabled = !!i803[25]
  return i802
}

Deserializers["UnityEngine.Rendering.Universal.UniversalAdditionalCameraData"] = function (request, data, root) {
  var i804 = root || request.c( 'UnityEngine.Rendering.Universal.UniversalAdditionalCameraData' )
  var i805 = data
  i804.m_RenderShadows = !!i805[0]
  i804.m_RequiresDepthTextureOption = i805[1]
  i804.m_RequiresOpaqueTextureOption = i805[2]
  i804.m_CameraType = i805[3]
  var i807 = i805[4]
  var i806 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Camera')))
  for(var i = 0; i < i807.length; i += 2) {
  request.r(i807[i + 0], i807[i + 1], 1, i806, '')
  }
  i804.m_Cameras = i806
  i804.m_RendererIndex = i805[5]
  i804.m_VolumeLayerMask = UnityEngine.LayerMask.FromIntegerValue( i805[6] )
  request.r(i805[7], i805[8], 0, i804, 'm_VolumeTrigger')
  i804.m_VolumeFrameworkUpdateModeOption = i805[9]
  i804.m_RenderPostProcessing = !!i805[10]
  i804.m_Antialiasing = i805[11]
  i804.m_AntialiasingQuality = i805[12]
  i804.m_StopNaN = !!i805[13]
  i804.m_Dithering = !!i805[14]
  i804.m_ClearDepth = !!i805[15]
  i804.m_AllowXRRendering = !!i805[16]
  i804.m_AllowHDROutput = !!i805[17]
  i804.m_UseScreenCoordOverride = !!i805[18]
  i804.m_ScreenSizeOverride = new pc.Vec4( i805[19], i805[20], i805[21], i805[22] )
  i804.m_ScreenCoordScaleBias = new pc.Vec4( i805[23], i805[24], i805[25], i805[26] )
  i804.m_RequiresDepthTexture = !!i805[27]
  i804.m_RequiresColorTexture = !!i805[28]
  i804.m_Version = i805[29]
  i804.m_TaaSettings = request.d('UnityEngine.Rendering.Universal.TemporalAA+Settings', i805[30], i804.m_TaaSettings)
  return i804
}

Deserializers["UnityEngine.Rendering.Universal.TemporalAA+Settings"] = function (request, data, root) {
  var i810 = root || request.c( 'UnityEngine.Rendering.Universal.TemporalAA+Settings' )
  var i811 = data
  i810.quality = i811[0]
  i810.frameInfluence = i811[1]
  i810.jitterScale = i811[2]
  i810.mipBias = i811[3]
  i810.varianceClampScale = i811[4]
  i810.contrastAdaptiveSharpening = i811[5]
  return i810
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Light"] = function (request, data, root) {
  var i812 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Light' )
  var i813 = data
  i812.type = i813[0]
  i812.color = new pc.Color(i813[1], i813[2], i813[3], i813[4])
  i812.cullingMask = i813[5]
  i812.intensity = i813[6]
  i812.range = i813[7]
  i812.spotAngle = i813[8]
  i812.shadows = i813[9]
  i812.shadowNormalBias = i813[10]
  i812.shadowBias = i813[11]
  i812.shadowStrength = i813[12]
  i812.shadowResolution = i813[13]
  i812.lightmapBakeType = i813[14]
  i812.renderMode = i813[15]
  request.r(i813[16], i813[17], 0, i812, 'cookie')
  i812.cookieSize = i813[18]
  i812.shadowNearPlane = i813[19]
  i812.occlusionMaskChannel = i813[20]
  i812.isBaked = !!i813[21]
  i812.mixedLightingMode = i813[22]
  i812.enabled = !!i813[23]
  return i812
}

Deserializers["UnityEngine.Rendering.Universal.UniversalAdditionalLightData"] = function (request, data, root) {
  var i814 = root || request.c( 'UnityEngine.Rendering.Universal.UniversalAdditionalLightData' )
  var i815 = data
  i814.m_Version = i815[0]
  i814.m_UsePipelineSettings = !!i815[1]
  i814.m_AdditionalLightsShadowResolutionTier = i815[2]
  i814.m_LightLayerMask = i815[3]
  i814.m_RenderingLayers = i815[4]
  i814.m_CustomShadowLayers = !!i815[5]
  i814.m_ShadowLayerMask = i815[6]
  i814.m_ShadowRenderingLayers = i815[7]
  i814.m_LightCookieSize = new pc.Vec2( i815[8], i815[9] )
  i814.m_LightCookieOffset = new pc.Vec2( i815[10], i815[11] )
  i814.m_SoftShadowQuality = i815[12]
  return i814
}

Deserializers["UnityEngine.Rendering.Volume"] = function (request, data, root) {
  var i816 = root || request.c( 'UnityEngine.Rendering.Volume' )
  var i817 = data
  i816.priority = i817[0]
  i816.blendDistance = i817[1]
  i816.weight = i817[2]
  request.r(i817[3], i817[4], 0, i816, 'sharedProfile')
  i816.m_IsGlobal = !!i817[5]
  return i816
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Animator"] = function (request, data, root) {
  var i818 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Animator' )
  var i819 = data
  request.r(i819[0], i819[1], 0, i818, 'animatorController')
  request.r(i819[2], i819[3], 0, i818, 'avatar')
  i818.updateMode = i819[4]
  i818.hasTransformHierarchy = !!i819[5]
  i818.applyRootMotion = !!i819[6]
  var i821 = i819[7]
  var i820 = []
  for(var i = 0; i < i821.length; i += 2) {
  request.r(i821[i + 0], i821[i + 1], 2, i820, '')
  }
  i818.humanBones = i820
  i818.enabled = !!i819[8]
  return i818
}

Deserializers["InterestObj"] = function (request, data, root) {
  var i824 = root || request.c( 'InterestObj' )
  var i825 = data
  i824.OnSelected = request.d('UnityEngine.Events.UnityEvent`1[[InterestObj, Assembly-CSharp, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null]]', i825[0], i824.OnSelected)
  var i827 = i825[1]
  var i826 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Transform')))
  for(var i = 0; i < i827.length; i += 2) {
  request.r(i827[i + 0], i827[i + 1], 1, i826, '')
  }
  i824.Waypoints = i826
  return i824
}

Deserializers["UnityEngine.Events.UnityEvent`1[[InterestObj, Assembly-CSharp, Version=0.0.0.0, Culture=neutral, PublicKeyToken=null]]"] = function (request, data, root) {
  var i828 = root || new (UnityEngine.Events.UnityEvent$1( Bridge.ns( 'InterestObj' ) ))
  var i829 = data
  i828.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i829[0], i828.m_PersistentCalls)
  return i828
}

Deserializers["UnityEngine.Events.PersistentCallGroup"] = function (request, data, root) {
  var i830 = root || request.c( 'UnityEngine.Events.PersistentCallGroup' )
  var i831 = data
  var i833 = i831[0]
  var i832 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Events.PersistentCall')))
  for(var i = 0; i < i833.length; i += 1) {
    i832.add(request.d('UnityEngine.Events.PersistentCall', i833[i + 0]));
  }
  i830.m_Calls = i832
  return i830
}

Deserializers["UnityEngine.Events.PersistentCall"] = function (request, data, root) {
  var i836 = root || request.c( 'UnityEngine.Events.PersistentCall' )
  var i837 = data
  request.r(i837[0], i837[1], 0, i836, 'm_Target')
  i836.m_TargetAssemblyTypeName = i837[2]
  i836.m_MethodName = i837[3]
  i836.m_Mode = i837[4]
  i836.m_Arguments = request.d('UnityEngine.Events.ArgumentCache', i837[5], i836.m_Arguments)
  i836.m_CallState = i837[6]
  return i836
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.BoxCollider"] = function (request, data, root) {
  var i840 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.BoxCollider' )
  var i841 = data
  i840.center = new pc.Vec3( i841[0], i841[1], i841[2] )
  i840.size = new pc.Vec3( i841[3], i841[4], i841[5] )
  i840.enabled = !!i841[6]
  i840.isTrigger = !!i841[7]
  request.r(i841[8], i841[9], 0, i840, 'material')
  return i840
}

Deserializers["Chest"] = function (request, data, root) {
  var i842 = root || request.c( 'Chest' )
  var i843 = data
  i842.HP = i843[0]
  request.r(i843[1], i843[2], 0, i842, 'HPText')
  request.r(i843[3], i843[4], 0, i842, 'VFX')
  request.r(i843[5], i843[6], 0, i842, 'interestObj')
  request.r(i843[7], i843[8], 0, i842, 'source')
  var i845 = i843[9]
  var i844 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioClip')))
  for(var i = 0; i < i845.length; i += 2) {
  request.r(i845[i + 0], i845[i + 1], 1, i844, '')
  }
  i842.clips = i844
  return i842
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.AudioSource"] = function (request, data, root) {
  var i848 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.AudioSource' )
  var i849 = data
  request.r(i849[0], i849[1], 0, i848, 'clip')
  request.r(i849[2], i849[3], 0, i848, 'outputAudioMixerGroup')
  i848.playOnAwake = !!i849[4]
  i848.loop = !!i849[5]
  i848.time = i849[6]
  i848.volume = i849[7]
  i848.pitch = i849[8]
  i848.enabled = !!i849[9]
  return i848
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer"] = function (request, data, root) {
  var i850 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer' )
  var i851 = data
  request.r(i851[0], i851[1], 0, i850, 'sharedMesh')
  var i853 = i851[2]
  var i852 = []
  for(var i = 0; i < i853.length; i += 2) {
  request.r(i853[i + 0], i853[i + 1], 2, i852, '')
  }
  i850.bones = i852
  i850.updateWhenOffscreen = !!i851[3]
  i850.localBounds = i851[4]
  request.r(i851[5], i851[6], 0, i850, 'rootBone')
  var i855 = i851[7]
  var i854 = []
  for(var i = 0; i < i855.length; i += 1) {
    i854.push( request.d('Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight', i855[i + 0]) );
  }
  i850.blendShapesWeights = i854
  i850.enabled = !!i851[8]
  request.r(i851[9], i851[10], 0, i850, 'sharedMaterial')
  var i857 = i851[11]
  var i856 = []
  for(var i = 0; i < i857.length; i += 2) {
  request.r(i857[i + 0], i857[i + 1], 2, i856, '')
  }
  i850.sharedMaterials = i856
  i850.receiveShadows = !!i851[12]
  i850.shadowCastingMode = i851[13]
  i850.sortingLayerID = i851[14]
  i850.sortingOrder = i851[15]
  i850.lightmapIndex = i851[16]
  i850.lightmapSceneIndex = i851[17]
  i850.lightmapScaleOffset = new pc.Vec4( i851[18], i851[19], i851[20], i851[21] )
  i850.lightProbeUsage = i851[22]
  i850.reflectionProbeUsage = i851[23]
  return i850
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight"] = function (request, data, root) {
  var i860 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight' )
  var i861 = data
  i860.weight = i861[0]
  return i860
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.RectTransform"] = function (request, data, root) {
  var i862 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.RectTransform' )
  var i863 = data
  i862.pivot = new pc.Vec2( i863[0], i863[1] )
  i862.anchorMin = new pc.Vec2( i863[2], i863[3] )
  i862.anchorMax = new pc.Vec2( i863[4], i863[5] )
  i862.sizeDelta = new pc.Vec2( i863[6], i863[7] )
  i862.anchoredPosition3D = new pc.Vec3( i863[8], i863[9], i863[10] )
  i862.rotation = new pc.Quat(i863[11], i863[12], i863[13], i863[14])
  i862.scale = new pc.Vec3( i863[15], i863[16], i863[17] )
  return i862
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshRenderer"] = function (request, data, root) {
  var i864 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshRenderer' )
  var i865 = data
  request.r(i865[0], i865[1], 0, i864, 'additionalVertexStreams')
  i864.enabled = !!i865[2]
  request.r(i865[3], i865[4], 0, i864, 'sharedMaterial')
  var i867 = i865[5]
  var i866 = []
  for(var i = 0; i < i867.length; i += 2) {
  request.r(i867[i + 0], i867[i + 1], 2, i866, '')
  }
  i864.sharedMaterials = i866
  i864.receiveShadows = !!i865[6]
  i864.shadowCastingMode = i865[7]
  i864.sortingLayerID = i865[8]
  i864.sortingOrder = i865[9]
  i864.lightmapIndex = i865[10]
  i864.lightmapSceneIndex = i865[11]
  i864.lightmapScaleOffset = new pc.Vec4( i865[12], i865[13], i865[14], i865[15] )
  i864.lightProbeUsage = i865[16]
  i864.reflectionProbeUsage = i865[17]
  return i864
}

Deserializers["TMPro.TextMeshPro"] = function (request, data, root) {
  var i868 = root || request.c( 'TMPro.TextMeshPro' )
  var i869 = data
  i868._SortingLayer = i869[0]
  i868._SortingLayerID = i869[1]
  i868._SortingOrder = i869[2]
  i868.m_hasFontAssetChanged = !!i869[3]
  request.r(i869[4], i869[5], 0, i868, 'm_renderer')
  i868.m_maskType = i869[6]
  i868.m_text = i869[7]
  i868.m_isRightToLeft = !!i869[8]
  request.r(i869[9], i869[10], 0, i868, 'm_fontAsset')
  request.r(i869[11], i869[12], 0, i868, 'm_sharedMaterial')
  var i871 = i869[13]
  var i870 = []
  for(var i = 0; i < i871.length; i += 2) {
  request.r(i871[i + 0], i871[i + 1], 2, i870, '')
  }
  i868.m_fontSharedMaterials = i870
  request.r(i869[14], i869[15], 0, i868, 'm_fontMaterial')
  var i873 = i869[16]
  var i872 = []
  for(var i = 0; i < i873.length; i += 2) {
  request.r(i873[i + 0], i873[i + 1], 2, i872, '')
  }
  i868.m_fontMaterials = i872
  i868.m_fontColor32 = UnityEngine.Color32.ConstructColor(i869[17], i869[18], i869[19], i869[20])
  i868.m_fontColor = new pc.Color(i869[21], i869[22], i869[23], i869[24])
  i868.m_enableVertexGradient = !!i869[25]
  i868.m_colorMode = i869[26]
  i868.m_fontColorGradient = request.d('TMPro.VertexGradient', i869[27], i868.m_fontColorGradient)
  request.r(i869[28], i869[29], 0, i868, 'm_fontColorGradientPreset')
  request.r(i869[30], i869[31], 0, i868, 'm_spriteAsset')
  i868.m_tintAllSprites = !!i869[32]
  request.r(i869[33], i869[34], 0, i868, 'm_StyleSheet')
  i868.m_TextStyleHashCode = i869[35]
  i868.m_overrideHtmlColors = !!i869[36]
  i868.m_faceColor = UnityEngine.Color32.ConstructColor(i869[37], i869[38], i869[39], i869[40])
  i868.m_fontSize = i869[41]
  i868.m_fontSizeBase = i869[42]
  i868.m_fontWeight = i869[43]
  i868.m_enableAutoSizing = !!i869[44]
  i868.m_fontSizeMin = i869[45]
  i868.m_fontSizeMax = i869[46]
  i868.m_fontStyle = i869[47]
  i868.m_HorizontalAlignment = i869[48]
  i868.m_VerticalAlignment = i869[49]
  i868.m_textAlignment = i869[50]
  i868.m_characterSpacing = i869[51]
  i868.m_wordSpacing = i869[52]
  i868.m_lineSpacing = i869[53]
  i868.m_lineSpacingMax = i869[54]
  i868.m_paragraphSpacing = i869[55]
  i868.m_charWidthMaxAdj = i869[56]
  i868.m_enableWordWrapping = !!i869[57]
  i868.m_wordWrappingRatios = i869[58]
  i868.m_overflowMode = i869[59]
  request.r(i869[60], i869[61], 0, i868, 'm_linkedTextComponent')
  request.r(i869[62], i869[63], 0, i868, 'parentLinkedComponent')
  i868.m_enableKerning = !!i869[64]
  i868.m_enableExtraPadding = !!i869[65]
  i868.checkPaddingRequired = !!i869[66]
  i868.m_isRichText = !!i869[67]
  i868.m_parseCtrlCharacters = !!i869[68]
  i868.m_isOrthographic = !!i869[69]
  i868.m_isCullingEnabled = !!i869[70]
  i868.m_horizontalMapping = i869[71]
  i868.m_verticalMapping = i869[72]
  i868.m_uvLineOffset = i869[73]
  i868.m_geometrySortingOrder = i869[74]
  i868.m_IsTextObjectScaleStatic = !!i869[75]
  i868.m_VertexBufferAutoSizeReduction = !!i869[76]
  i868.m_useMaxVisibleDescender = !!i869[77]
  i868.m_pageToDisplay = i869[78]
  i868.m_margin = new pc.Vec4( i869[79], i869[80], i869[81], i869[82] )
  i868.m_isUsingLegacyAnimationComponent = !!i869[83]
  i868.m_isVolumetricText = !!i869[84]
  request.r(i869[85], i869[86], 0, i868, 'm_Material')
  i868.m_Maskable = !!i869[87]
  i868.m_Color = new pc.Color(i869[88], i869[89], i869[90], i869[91])
  i868.m_RaycastTarget = !!i869[92]
  i868.m_RaycastPadding = new pc.Vec4( i869[93], i869[94], i869[95], i869[96] )
  return i868
}

Deserializers["TMPro.VertexGradient"] = function (request, data, root) {
  var i874 = root || request.c( 'TMPro.VertexGradient' )
  var i875 = data
  i874.topLeft = new pc.Color(i875[0], i875[1], i875[2], i875[3])
  i874.topRight = new pc.Color(i875[4], i875[5], i875[6], i875[7])
  i874.bottomLeft = new pc.Color(i875[8], i875[9], i875[10], i875[11])
  i874.bottomRight = new pc.Color(i875[12], i875[13], i875[14], i875[15])
  return i874
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.MeshFilter"] = function (request, data, root) {
  var i876 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.MeshFilter' )
  var i877 = data
  request.r(i877[0], i877[1], 0, i876, 'sharedMesh')
  return i876
}

Deserializers["FishAnimations"] = function (request, data, root) {
  var i878 = root || request.c( 'FishAnimations' )
  var i879 = data
  var i881 = i879[0]
  var i880 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Animator')))
  for(var i = 0; i < i881.length; i += 2) {
  request.r(i881[i + 0], i881[i + 1], 1, i880, '')
  }
  i878.animators = i880
  var i883 = i879[1]
  var i882 = new (System.Collections.Generic.List$1(Bridge.ns('System.String')))
  for(var i = 0; i < i883.length; i += 1) {
    i882.add(i883[i + 0]);
  }
  i878.animNames = i882
  return i878
}

Deserializers["BezierPathDrawer"] = function (request, data, root) {
  var i888 = root || request.c( 'BezierPathDrawer' )
  var i889 = data
  request.r(i889[0], i889[1], 0, i888, 'PointPrefab')
  request.r(i889[2], i889[3], 0, i888, 'StepsParent')
  i888.Spacing = i889[4]
  i888.FadeInDuration = i889[5]
  i888.FadeOutDuration = i889[6]
  i888.CascadeDelay = i889[7]
  return i888
}

Deserializers["Player"] = function (request, data, root) {
  var i890 = root || request.c( 'Player' )
  var i891 = data
  i890.Speed = i891[0]
  i890.InteractionRadius = i891[1]
  i890.canInteraction = !!i891[2]
  i890.HP = i891[3]
  request.r(i891[4], i891[5], 0, i890, 'HPText')
  request.r(i891[6], i891[7], 0, i890, 'VFX')
  request.r(i891[8], i891[9], 0, i890, 'interestObj')
  request.r(i891[10], i891[11], 0, i890, 'source')
  var i893 = i891[12]
  var i892 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioClip')))
  for(var i = 0; i < i893.length; i += 2) {
  request.r(i893[i + 0], i893[i + 1], 1, i892, '')
  }
  i890.clips = i892
  i890.OnEndInteraction = request.d('UnityEngine.Events.UnityEvent', i891[13], i890.OnEndInteraction)
  request.r(i891[14], i891[15], 0, i890, 'mainUI')
  request.r(i891[16], i891[17], 0, i890, 'animator')
  return i890
}

Deserializers["UnityEngine.Events.UnityEvent"] = function (request, data, root) {
  var i894 = root || request.c( 'UnityEngine.Events.UnityEvent' )
  var i895 = data
  i894.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i895[0], i894.m_PersistentCalls)
  return i894
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Rigidbody"] = function (request, data, root) {
  var i896 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Rigidbody' )
  var i897 = data
  i896.mass = i897[0]
  i896.drag = i897[1]
  i896.angularDrag = i897[2]
  i896.useGravity = !!i897[3]
  i896.isKinematic = !!i897[4]
  i896.constraints = i897[5]
  i896.maxAngularVelocity = i897[6]
  i896.collisionDetectionMode = i897[7]
  i896.interpolation = i897[8]
  return i896
}

Deserializers["Enemy"] = function (request, data, root) {
  var i898 = root || request.c( 'Enemy' )
  var i899 = data
  i898.HP = i899[0]
  request.r(i899[1], i899[2], 0, i898, 'HPText')
  request.r(i899[3], i899[4], 0, i898, 'VFX')
  request.r(i899[5], i899[6], 0, i898, 'interestObj')
  request.r(i899[7], i899[8], 0, i898, 'source')
  var i901 = i899[9]
  var i900 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.AudioClip')))
  for(var i = 0; i < i901.length; i += 2) {
  request.r(i901[i + 0], i901[i + 1], 1, i900, '')
  }
  i898.clips = i900
  request.r(i899[10], i899[11], 0, i898, 'animator')
  return i898
}

Deserializers["UnityEngine.Events.ArgumentCache"] = function (request, data, root) {
  var i902 = root || request.c( 'UnityEngine.Events.ArgumentCache' )
  var i903 = data
  request.r(i903[0], i903[1], 0, i902, 'm_ObjectArgument')
  i902.m_ObjectArgumentAssemblyTypeName = i903[2]
  i902.m_IntArgument = i903[3]
  i902.m_FloatArgument = i903[4]
  i902.m_StringArgument = i903[5]
  i902.m_BoolArgument = !!i903[6]
  return i902
}

Deserializers["WayPoinChanger"] = function (request, data, root) {
  var i904 = root || request.c( 'WayPoinChanger' )
  var i905 = data
  request.r(i905[0], i905[1], 0, i904, 'tranform')
  request.r(i905[2], i905[3], 0, i904, 'targetTransform')
  return i904
}

Deserializers["BootStrap"] = function (request, data, root) {
  var i906 = root || request.c( 'BootStrap' )
  var i907 = data
  return i906
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.Canvas"] = function (request, data, root) {
  var i908 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.Canvas' )
  var i909 = data
  i908.planeDistance = i909[0]
  i908.referencePixelsPerUnit = i909[1]
  i908.isFallbackOverlay = !!i909[2]
  i908.renderMode = i909[3]
  i908.renderOrder = i909[4]
  i908.sortingLayerName = i909[5]
  i908.sortingOrder = i909[6]
  i908.scaleFactor = i909[7]
  request.r(i909[8], i909[9], 0, i908, 'worldCamera')
  i908.overrideSorting = !!i909[10]
  i908.pixelPerfect = !!i909[11]
  i908.targetDisplay = i909[12]
  i908.overridePixelPerfect = !!i909[13]
  i908.enabled = !!i909[14]
  return i908
}

Deserializers["UnityEngine.UI.CanvasScaler"] = function (request, data, root) {
  var i910 = root || request.c( 'UnityEngine.UI.CanvasScaler' )
  var i911 = data
  i910.m_UiScaleMode = i911[0]
  i910.m_ReferencePixelsPerUnit = i911[1]
  i910.m_ScaleFactor = i911[2]
  i910.m_ReferenceResolution = new pc.Vec2( i911[3], i911[4] )
  i910.m_ScreenMatchMode = i911[5]
  i910.m_MatchWidthOrHeight = i911[6]
  i910.m_PhysicalUnit = i911[7]
  i910.m_FallbackScreenDPI = i911[8]
  i910.m_DefaultSpriteDPI = i911[9]
  i910.m_DynamicPixelsPerUnit = i911[10]
  i910.m_PresetInfoIsWorld = !!i911[11]
  return i910
}

Deserializers["UnityEngine.UI.GraphicRaycaster"] = function (request, data, root) {
  var i912 = root || request.c( 'UnityEngine.UI.GraphicRaycaster' )
  var i913 = data
  i912.m_IgnoreReversedGraphics = !!i913[0]
  i912.m_BlockingObjects = i913[1]
  i912.m_BlockingMask = UnityEngine.LayerMask.FromIntegerValue( i913[2] )
  return i912
}

Deserializers["MainUI"] = function (request, data, root) {
  var i914 = root || request.c( 'MainUI' )
  var i915 = data
  request.r(i915[0], i915[1], 0, i914, 'panel')
  request.r(i915[2], i915[3], 0, i914, 'button')
  request.r(i915[4], i915[5], 0, i914, 'source')
  return i914
}

Deserializers["Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer"] = function (request, data, root) {
  var i916 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer' )
  var i917 = data
  i916.cullTransparentMesh = !!i917[0]
  return i916
}

Deserializers["UnityEngine.UI.Image"] = function (request, data, root) {
  var i918 = root || request.c( 'UnityEngine.UI.Image' )
  var i919 = data
  request.r(i919[0], i919[1], 0, i918, 'm_Sprite')
  i918.m_Type = i919[2]
  i918.m_PreserveAspect = !!i919[3]
  i918.m_FillCenter = !!i919[4]
  i918.m_FillMethod = i919[5]
  i918.m_FillAmount = i919[6]
  i918.m_FillClockwise = !!i919[7]
  i918.m_FillOrigin = i919[8]
  i918.m_UseSpriteMesh = !!i919[9]
  i918.m_PixelsPerUnitMultiplier = i919[10]
  request.r(i919[11], i919[12], 0, i918, 'm_Material')
  i918.m_Maskable = !!i919[13]
  i918.m_Color = new pc.Color(i919[14], i919[15], i919[16], i919[17])
  i918.m_RaycastTarget = !!i919[18]
  i918.m_RaycastPadding = new pc.Vec4( i919[19], i919[20], i919[21], i919[22] )
  return i918
}

Deserializers["UnityEngine.UI.Button"] = function (request, data, root) {
  var i920 = root || request.c( 'UnityEngine.UI.Button' )
  var i921 = data
  i920.m_OnClick = request.d('UnityEngine.UI.Button+ButtonClickedEvent', i921[0], i920.m_OnClick)
  i920.m_Navigation = request.d('UnityEngine.UI.Navigation', i921[1], i920.m_Navigation)
  i920.m_Transition = i921[2]
  i920.m_Colors = request.d('UnityEngine.UI.ColorBlock', i921[3], i920.m_Colors)
  i920.m_SpriteState = request.d('UnityEngine.UI.SpriteState', i921[4], i920.m_SpriteState)
  i920.m_AnimationTriggers = request.d('UnityEngine.UI.AnimationTriggers', i921[5], i920.m_AnimationTriggers)
  i920.m_Interactable = !!i921[6]
  request.r(i921[7], i921[8], 0, i920, 'm_TargetGraphic')
  return i920
}

Deserializers["UnityEngine.UI.Button+ButtonClickedEvent"] = function (request, data, root) {
  var i922 = root || request.c( 'UnityEngine.UI.Button+ButtonClickedEvent' )
  var i923 = data
  i922.m_PersistentCalls = request.d('UnityEngine.Events.PersistentCallGroup', i923[0], i922.m_PersistentCalls)
  return i922
}

Deserializers["UnityEngine.UI.Navigation"] = function (request, data, root) {
  var i924 = root || request.c( 'UnityEngine.UI.Navigation' )
  var i925 = data
  i924.m_Mode = i925[0]
  i924.m_WrapAround = !!i925[1]
  request.r(i925[2], i925[3], 0, i924, 'm_SelectOnUp')
  request.r(i925[4], i925[5], 0, i924, 'm_SelectOnDown')
  request.r(i925[6], i925[7], 0, i924, 'm_SelectOnLeft')
  request.r(i925[8], i925[9], 0, i924, 'm_SelectOnRight')
  return i924
}

Deserializers["UnityEngine.UI.ColorBlock"] = function (request, data, root) {
  var i926 = root || request.c( 'UnityEngine.UI.ColorBlock' )
  var i927 = data
  i926.m_NormalColor = new pc.Color(i927[0], i927[1], i927[2], i927[3])
  i926.m_HighlightedColor = new pc.Color(i927[4], i927[5], i927[6], i927[7])
  i926.m_PressedColor = new pc.Color(i927[8], i927[9], i927[10], i927[11])
  i926.m_SelectedColor = new pc.Color(i927[12], i927[13], i927[14], i927[15])
  i926.m_DisabledColor = new pc.Color(i927[16], i927[17], i927[18], i927[19])
  i926.m_ColorMultiplier = i927[20]
  i926.m_FadeDuration = i927[21]
  return i926
}

Deserializers["UnityEngine.UI.SpriteState"] = function (request, data, root) {
  var i928 = root || request.c( 'UnityEngine.UI.SpriteState' )
  var i929 = data
  request.r(i929[0], i929[1], 0, i928, 'm_HighlightedSprite')
  request.r(i929[2], i929[3], 0, i928, 'm_PressedSprite')
  request.r(i929[4], i929[5], 0, i928, 'm_SelectedSprite')
  request.r(i929[6], i929[7], 0, i928, 'm_DisabledSprite')
  return i928
}

Deserializers["UnityEngine.UI.AnimationTriggers"] = function (request, data, root) {
  var i930 = root || request.c( 'UnityEngine.UI.AnimationTriggers' )
  var i931 = data
  i930.m_NormalTrigger = i931[0]
  i930.m_HighlightedTrigger = i931[1]
  i930.m_PressedTrigger = i931[2]
  i930.m_SelectedTrigger = i931[3]
  i930.m_DisabledTrigger = i931[4]
  return i930
}

Deserializers["TMPro.TextMeshProUGUI"] = function (request, data, root) {
  var i932 = root || request.c( 'TMPro.TextMeshProUGUI' )
  var i933 = data
  i932.m_hasFontAssetChanged = !!i933[0]
  request.r(i933[1], i933[2], 0, i932, 'm_baseMaterial')
  i932.m_maskOffset = new pc.Vec4( i933[3], i933[4], i933[5], i933[6] )
  i932.m_text = i933[7]
  i932.m_isRightToLeft = !!i933[8]
  request.r(i933[9], i933[10], 0, i932, 'm_fontAsset')
  request.r(i933[11], i933[12], 0, i932, 'm_sharedMaterial')
  var i935 = i933[13]
  var i934 = []
  for(var i = 0; i < i935.length; i += 2) {
  request.r(i935[i + 0], i935[i + 1], 2, i934, '')
  }
  i932.m_fontSharedMaterials = i934
  request.r(i933[14], i933[15], 0, i932, 'm_fontMaterial')
  var i937 = i933[16]
  var i936 = []
  for(var i = 0; i < i937.length; i += 2) {
  request.r(i937[i + 0], i937[i + 1], 2, i936, '')
  }
  i932.m_fontMaterials = i936
  i932.m_fontColor32 = UnityEngine.Color32.ConstructColor(i933[17], i933[18], i933[19], i933[20])
  i932.m_fontColor = new pc.Color(i933[21], i933[22], i933[23], i933[24])
  i932.m_enableVertexGradient = !!i933[25]
  i932.m_colorMode = i933[26]
  i932.m_fontColorGradient = request.d('TMPro.VertexGradient', i933[27], i932.m_fontColorGradient)
  request.r(i933[28], i933[29], 0, i932, 'm_fontColorGradientPreset')
  request.r(i933[30], i933[31], 0, i932, 'm_spriteAsset')
  i932.m_tintAllSprites = !!i933[32]
  request.r(i933[33], i933[34], 0, i932, 'm_StyleSheet')
  i932.m_TextStyleHashCode = i933[35]
  i932.m_overrideHtmlColors = !!i933[36]
  i932.m_faceColor = UnityEngine.Color32.ConstructColor(i933[37], i933[38], i933[39], i933[40])
  i932.m_fontSize = i933[41]
  i932.m_fontSizeBase = i933[42]
  i932.m_fontWeight = i933[43]
  i932.m_enableAutoSizing = !!i933[44]
  i932.m_fontSizeMin = i933[45]
  i932.m_fontSizeMax = i933[46]
  i932.m_fontStyle = i933[47]
  i932.m_HorizontalAlignment = i933[48]
  i932.m_VerticalAlignment = i933[49]
  i932.m_textAlignment = i933[50]
  i932.m_characterSpacing = i933[51]
  i932.m_wordSpacing = i933[52]
  i932.m_lineSpacing = i933[53]
  i932.m_lineSpacingMax = i933[54]
  i932.m_paragraphSpacing = i933[55]
  i932.m_charWidthMaxAdj = i933[56]
  i932.m_enableWordWrapping = !!i933[57]
  i932.m_wordWrappingRatios = i933[58]
  i932.m_overflowMode = i933[59]
  request.r(i933[60], i933[61], 0, i932, 'm_linkedTextComponent')
  request.r(i933[62], i933[63], 0, i932, 'parentLinkedComponent')
  i932.m_enableKerning = !!i933[64]
  i932.m_enableExtraPadding = !!i933[65]
  i932.checkPaddingRequired = !!i933[66]
  i932.m_isRichText = !!i933[67]
  i932.m_parseCtrlCharacters = !!i933[68]
  i932.m_isOrthographic = !!i933[69]
  i932.m_isCullingEnabled = !!i933[70]
  i932.m_horizontalMapping = i933[71]
  i932.m_verticalMapping = i933[72]
  i932.m_uvLineOffset = i933[73]
  i932.m_geometrySortingOrder = i933[74]
  i932.m_IsTextObjectScaleStatic = !!i933[75]
  i932.m_VertexBufferAutoSizeReduction = !!i933[76]
  i932.m_useMaxVisibleDescender = !!i933[77]
  i932.m_pageToDisplay = i933[78]
  i932.m_margin = new pc.Vec4( i933[79], i933[80], i933[81], i933[82] )
  i932.m_isUsingLegacyAnimationComponent = !!i933[83]
  i932.m_isVolumetricText = !!i933[84]
  request.r(i933[85], i933[86], 0, i932, 'm_Material')
  i932.m_Maskable = !!i933[87]
  i932.m_Color = new pc.Color(i933[88], i933[89], i933[90], i933[91])
  i932.m_RaycastTarget = !!i933[92]
  i932.m_RaycastPadding = new pc.Vec4( i933[93], i933[94], i933[95], i933[96] )
  return i932
}

Deserializers["UnityEngine.EventSystems.EventSystem"] = function (request, data, root) {
  var i938 = root || request.c( 'UnityEngine.EventSystems.EventSystem' )
  var i939 = data
  request.r(i939[0], i939[1], 0, i938, 'm_FirstSelected')
  i938.m_sendNavigationEvents = !!i939[2]
  i938.m_DragThreshold = i939[3]
  return i938
}

Deserializers["UnityEngine.InputSystem.UI.InputSystemUIInputModule"] = function (request, data, root) {
  var i940 = root || request.c( 'UnityEngine.InputSystem.UI.InputSystemUIInputModule' )
  var i941 = data
  i940.m_MoveRepeatDelay = i941[0]
  i940.m_MoveRepeatRate = i941[1]
  request.r(i941[2], i941[3], 0, i940, 'm_XRTrackingOrigin')
  request.r(i941[4], i941[5], 0, i940, 'm_ActionsAsset')
  request.r(i941[6], i941[7], 0, i940, 'm_PointAction')
  request.r(i941[8], i941[9], 0, i940, 'm_MoveAction')
  request.r(i941[10], i941[11], 0, i940, 'm_SubmitAction')
  request.r(i941[12], i941[13], 0, i940, 'm_CancelAction')
  request.r(i941[14], i941[15], 0, i940, 'm_LeftClickAction')
  request.r(i941[16], i941[17], 0, i940, 'm_MiddleClickAction')
  request.r(i941[18], i941[19], 0, i940, 'm_RightClickAction')
  request.r(i941[20], i941[21], 0, i940, 'm_ScrollWheelAction')
  request.r(i941[22], i941[23], 0, i940, 'm_TrackedDevicePositionAction')
  request.r(i941[24], i941[25], 0, i940, 'm_TrackedDeviceOrientationAction')
  i940.m_DeselectOnBackgroundClick = !!i941[26]
  i940.m_PointerBehavior = i941[27]
  i940.m_CursorLockBehavior = i941[28]
  i940.m_ScrollDeltaPerTick = i941[29]
  i940.m_SendPointerHoverToParent = !!i941[30]
  return i940
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings"] = function (request, data, root) {
  var i942 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings' )
  var i943 = data
  i942.ambientIntensity = i943[0]
  i942.reflectionIntensity = i943[1]
  i942.ambientMode = i943[2]
  i942.ambientLight = new pc.Color(i943[3], i943[4], i943[5], i943[6])
  i942.ambientSkyColor = new pc.Color(i943[7], i943[8], i943[9], i943[10])
  i942.ambientGroundColor = new pc.Color(i943[11], i943[12], i943[13], i943[14])
  i942.ambientEquatorColor = new pc.Color(i943[15], i943[16], i943[17], i943[18])
  i942.fogColor = new pc.Color(i943[19], i943[20], i943[21], i943[22])
  i942.fogEndDistance = i943[23]
  i942.fogStartDistance = i943[24]
  i942.fogDensity = i943[25]
  i942.fog = !!i943[26]
  request.r(i943[27], i943[28], 0, i942, 'skybox')
  i942.fogMode = i943[29]
  var i945 = i943[30]
  var i944 = []
  for(var i = 0; i < i945.length; i += 1) {
    i944.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap', i945[i + 0]) );
  }
  i942.lightmaps = i944
  i942.lightProbes = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes', i943[31], i942.lightProbes)
  i942.lightmapsMode = i943[32]
  i942.mixedBakeMode = i943[33]
  i942.environmentLightingMode = i943[34]
  i942.ambientProbe = new pc.SphericalHarmonicsL2(i943[35])
  request.r(i943[36], i943[37], 0, i942, 'customReflection')
  request.r(i943[38], i943[39], 0, i942, 'defaultReflection')
  i942.defaultReflectionMode = i943[40]
  i942.defaultReflectionResolution = i943[41]
  i942.sunLightObjectId = i943[42]
  i942.pixelLightCount = i943[43]
  i942.defaultReflectionHDR = !!i943[44]
  i942.hasLightDataAsset = !!i943[45]
  i942.hasManualGenerate = !!i943[46]
  return i942
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap"] = function (request, data, root) {
  var i948 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap' )
  var i949 = data
  request.r(i949[0], i949[1], 0, i948, 'lightmapColor')
  request.r(i949[2], i949[3], 0, i948, 'lightmapDirection')
  request.r(i949[4], i949[5], 0, i948, 'shadowMask')
  return i948
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes"] = function (request, data, root) {
  var i950 = root || new UnityEngine.LightProbes()
  var i951 = data
  return i950
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.UniversalRenderPipelineAsset"] = function (request, data, root) {
  var i958 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.UniversalRenderPipelineAsset' )
  var i959 = data
  i958.AdditionalLightsRenderingMode = i959[0]
  i958.LightRenderingMode = request.d('Luna.Unity.DTO.UnityEngine.Assets.LightRenderingMode', i959[1], i958.LightRenderingMode)
  i958.MainLightRenderingModeValue = i959[2]
  i958.SupportsMainLightShadows = !!i959[3]
  i958.MixedLightingSupported = !!i959[4]
  i958.MainLightShadowmapResolutionValue = i959[5]
  i958.SupportsSoftShadows = !!i959[6]
  i958.SoftShadowQualityValue = i959[7]
  i958.ShadowDistance = i959[8]
  i958.ShadowCascadeCount = i959[9]
  i958.Cascade2Split = i959[10]
  i958.Cascade3Split = new pc.Vec2( i959[11], i959[12] )
  i958.Cascade4Split = new pc.Vec3( i959[13], i959[14], i959[15] )
  i958.CascadeBorder = i959[16]
  i958.ShadowDepthBias = i959[17]
  i958.ShadowNormalBias = i959[18]
  i958.RequireDepthTexture = !!i959[19]
  i958.RequireOpaqueTexture = !!i959[20]
  i958.scriptableRendererData = request.d('Luna.Unity.DTO.UnityEngine.Assets.ScriptableRendererData', i959[21], i958.scriptableRendererData)
  return i958
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.LightRenderingMode"] = function (request, data, root) {
  var i960 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.LightRenderingMode' )
  var i961 = data
  i960.Disabled = i961[0]
  i960.PerVertex = i961[1]
  i960.PerPixel = i961[2]
  return i960
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ScriptableRendererData"] = function (request, data, root) {
  var i962 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ScriptableRendererData' )
  var i963 = data
  i962.opaqueLayerMask = i963[0]
  i962.transparentLayerMask = i963[1]
  var i965 = i963[2]
  var i964 = []
  for(var i = 0; i < i965.length; i += 1) {
    i964.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderObjects', i965[i + 0]) );
  }
  i962.RenderObjectsFeatures = i964
  i962.name = i963[3]
  return i962
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderObjects"] = function (request, data, root) {
  var i968 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderObjects' )
  var i969 = data
  i968.settings = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+RenderObjectsSettings', i969[0], i968.settings)
  i968.name = i969[1]
  i968.typeName = i969[2]
  return i968
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader"] = function (request, data, root) {
  var i970 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader' )
  var i971 = data
  var i973 = i971[0]
  var i972 = new (System.Collections.Generic.List$1(Bridge.ns('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError')))
  for(var i = 0; i < i973.length; i += 1) {
    i972.add(request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError', i973[i + 0]));
  }
  i970.ShaderCompilationErrors = i972
  i970.name = i971[1]
  i970.guid = i971[2]
  var i975 = i971[3]
  var i974 = []
  for(var i = 0; i < i975.length; i += 1) {
    i974.push( i975[i + 0] );
  }
  i970.shaderDefinedKeywords = i974
  var i977 = i971[4]
  var i976 = []
  for(var i = 0; i < i977.length; i += 1) {
    i976.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass', i977[i + 0]) );
  }
  i970.passes = i976
  var i979 = i971[5]
  var i978 = []
  for(var i = 0; i < i979.length; i += 1) {
    i978.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass', i979[i + 0]) );
  }
  i970.usePasses = i978
  var i981 = i971[6]
  var i980 = []
  for(var i = 0; i < i981.length; i += 1) {
    i980.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue', i981[i + 0]) );
  }
  i970.defaultParameterValues = i980
  request.r(i971[7], i971[8], 0, i970, 'unityFallbackShader')
  i970.readDepth = !!i971[9]
  i970.hasDepthOnlyPass = !!i971[10]
  i970.isCreatedByShaderGraph = !!i971[11]
  i970.disableBatching = !!i971[12]
  i970.compiled = !!i971[13]
  return i970
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError"] = function (request, data, root) {
  var i984 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError' )
  var i985 = data
  i984.shaderName = i985[0]
  i984.errorMessage = i985[1]
  return i984
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass"] = function (request, data, root) {
  var i990 = root || new pc.UnityShaderPass()
  var i991 = data
  i990.id = i991[0]
  i990.subShaderIndex = i991[1]
  i990.name = i991[2]
  i990.passType = i991[3]
  i990.grabPassTextureName = i991[4]
  i990.usePass = !!i991[5]
  i990.zTest = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i991[6], i990.zTest)
  i990.zWrite = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i991[7], i990.zWrite)
  i990.culling = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i991[8], i990.culling)
  i990.blending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i991[9], i990.blending)
  i990.alphaBlending = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending', i991[10], i990.alphaBlending)
  i990.colorWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i991[11], i990.colorWriteMask)
  i990.offsetUnits = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i991[12], i990.offsetUnits)
  i990.offsetFactor = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i991[13], i990.offsetFactor)
  i990.stencilRef = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i991[14], i990.stencilRef)
  i990.stencilReadMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i991[15], i990.stencilReadMask)
  i990.stencilWriteMask = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i991[16], i990.stencilWriteMask)
  i990.stencilOp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i991[17], i990.stencilOp)
  i990.stencilOpFront = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i991[18], i990.stencilOpFront)
  i990.stencilOpBack = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp', i991[19], i990.stencilOpBack)
  var i993 = i991[20]
  var i992 = []
  for(var i = 0; i < i993.length; i += 1) {
    i992.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag', i993[i + 0]) );
  }
  i990.tags = i992
  var i995 = i991[21]
  var i994 = []
  for(var i = 0; i < i995.length; i += 1) {
    i994.push( i995[i + 0] );
  }
  i990.passDefinedKeywords = i994
  var i997 = i991[22]
  var i996 = []
  for(var i = 0; i < i997.length; i += 1) {
    i996.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup', i997[i + 0]) );
  }
  i990.passDefinedKeywordGroups = i996
  var i999 = i991[23]
  var i998 = []
  for(var i = 0; i < i999.length; i += 1) {
    i998.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i999[i + 0]) );
  }
  i990.variants = i998
  var i1001 = i991[24]
  var i1000 = []
  for(var i = 0; i < i1001.length; i += 1) {
    i1000.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant', i1001[i + 0]) );
  }
  i990.excludedVariants = i1000
  i990.hasDepthReader = !!i991[25]
  return i990
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value"] = function (request, data, root) {
  var i1002 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value' )
  var i1003 = data
  i1002.val = i1003[0]
  i1002.name = i1003[1]
  return i1002
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending"] = function (request, data, root) {
  var i1004 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending' )
  var i1005 = data
  i1004.src = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1005[0], i1004.src)
  i1004.dst = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1005[1], i1004.dst)
  i1004.op = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1005[2], i1004.op)
  return i1004
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp"] = function (request, data, root) {
  var i1006 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp' )
  var i1007 = data
  i1006.pass = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1007[0], i1006.pass)
  i1006.fail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1007[1], i1006.fail)
  i1006.zFail = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1007[2], i1006.zFail)
  i1006.comp = request.d('Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value', i1007[3], i1006.comp)
  return i1006
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag"] = function (request, data, root) {
  var i1010 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag' )
  var i1011 = data
  i1010.name = i1011[0]
  i1010.value = i1011[1]
  return i1010
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup"] = function (request, data, root) {
  var i1014 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup' )
  var i1015 = data
  var i1017 = i1015[0]
  var i1016 = []
  for(var i = 0; i < i1017.length; i += 1) {
    i1016.push( i1017[i + 0] );
  }
  i1014.keywords = i1016
  i1014.hasDiscard = !!i1015[1]
  return i1014
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant"] = function (request, data, root) {
  var i1020 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant' )
  var i1021 = data
  i1020.passId = i1021[0]
  i1020.subShaderIndex = i1021[1]
  var i1023 = i1021[2]
  var i1022 = []
  for(var i = 0; i < i1023.length; i += 1) {
    i1022.push( i1023[i + 0] );
  }
  i1020.keywords = i1022
  i1020.vertexProgram = i1021[3]
  i1020.fragmentProgram = i1021[4]
  i1020.exportedForWebGl2 = !!i1021[5]
  i1020.readDepth = !!i1021[6]
  return i1020
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass"] = function (request, data, root) {
  var i1026 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass' )
  var i1027 = data
  request.r(i1027[0], i1027[1], 0, i1026, 'shader')
  i1026.pass = i1027[2]
  return i1026
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue"] = function (request, data, root) {
  var i1030 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue' )
  var i1031 = data
  i1030.name = i1031[0]
  i1030.type = i1031[1]
  i1030.value = new pc.Vec4( i1031[2], i1031[3], i1031[4], i1031[5] )
  i1030.textureValue = i1031[6]
  i1030.shaderPropertyFlag = i1031[7]
  return i1030
}

Deserializers["Luna.Unity.DTO.UnityEngine.Textures.Sprite"] = function (request, data, root) {
  var i1032 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Textures.Sprite' )
  var i1033 = data
  i1032.name = i1033[0]
  request.r(i1033[1], i1033[2], 0, i1032, 'texture')
  i1032.aabb = i1033[3]
  i1032.vertices = i1033[4]
  i1032.triangles = i1033[5]
  i1032.textureRect = UnityEngine.Rect.MinMaxRect(i1033[6], i1033[7], i1033[8], i1033[9])
  i1032.packedRect = UnityEngine.Rect.MinMaxRect(i1033[10], i1033[11], i1033[12], i1033[13])
  i1032.border = new pc.Vec4( i1033[14], i1033[15], i1033[16], i1033[17] )
  i1032.transparency = i1033[18]
  i1032.bounds = i1033[19]
  i1032.pixelsPerUnit = i1033[20]
  i1032.textureWidth = i1033[21]
  i1032.textureHeight = i1033[22]
  i1032.nativeSize = new pc.Vec2( i1033[23], i1033[24] )
  i1032.pivot = new pc.Vec2( i1033[25], i1033[26] )
  i1032.textureRectOffset = new pc.Vec2( i1033[27], i1033[28] )
  return i1032
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.AudioClip"] = function (request, data, root) {
  var i1034 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.AudioClip' )
  var i1035 = data
  i1034.name = i1035[0]
  return i1034
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip"] = function (request, data, root) {
  var i1036 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip' )
  var i1037 = data
  i1036.name = i1037[0]
  i1036.wrapMode = i1037[1]
  i1036.isLooping = !!i1037[2]
  i1036.length = i1037[3]
  var i1039 = i1037[4]
  var i1038 = []
  for(var i = 0; i < i1039.length; i += 1) {
    i1038.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve', i1039[i + 0]) );
  }
  i1036.curves = i1038
  var i1041 = i1037[5]
  var i1040 = []
  for(var i = 0; i < i1041.length; i += 1) {
    i1040.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent', i1041[i + 0]) );
  }
  i1036.events = i1040
  i1036.halfPrecision = !!i1037[6]
  i1036._frameRate = i1037[7]
  i1036.localBounds = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds', i1037[8], i1036.localBounds)
  i1036.hasMuscleCurves = !!i1037[9]
  var i1043 = i1037[10]
  var i1042 = []
  for(var i = 0; i < i1043.length; i += 1) {
    i1042.push( i1043[i + 0] );
  }
  i1036.clipMuscleConstant = i1042
  i1036.clipBindingConstant = request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant', i1037[11], i1036.clipBindingConstant)
  return i1036
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve"] = function (request, data, root) {
  var i1046 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve' )
  var i1047 = data
  i1046.path = i1047[0]
  i1046.hash = i1047[1]
  i1046.componentType = i1047[2]
  i1046.property = i1047[3]
  i1046.keys = i1047[4]
  var i1049 = i1047[5]
  var i1048 = []
  for(var i = 0; i < i1049.length; i += 1) {
    i1048.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey', i1049[i + 0]) );
  }
  i1046.objectReferenceKeys = i1048
  return i1046
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey"] = function (request, data, root) {
  var i1052 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey' )
  var i1053 = data
  i1052.time = i1053[0]
  request.r(i1053[1], i1053[2], 0, i1052, 'value')
  return i1052
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent"] = function (request, data, root) {
  var i1056 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent' )
  var i1057 = data
  i1056.functionName = i1057[0]
  i1056.floatParameter = i1057[1]
  i1056.intParameter = i1057[2]
  i1056.stringParameter = i1057[3]
  request.r(i1057[4], i1057[5], 0, i1056, 'objectReferenceParameter')
  i1056.time = i1057[6]
  return i1056
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds"] = function (request, data, root) {
  var i1058 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds' )
  var i1059 = data
  i1058.center = new pc.Vec3( i1059[0], i1059[1], i1059[2] )
  i1058.extends = new pc.Vec3( i1059[3], i1059[4], i1059[5] )
  return i1058
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant"] = function (request, data, root) {
  var i1062 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant' )
  var i1063 = data
  var i1065 = i1063[0]
  var i1064 = []
  for(var i = 0; i < i1065.length; i += 1) {
    i1064.push( i1065[i + 0] );
  }
  i1062.genericBindings = i1064
  var i1067 = i1063[1]
  var i1066 = []
  for(var i = 0; i < i1067.length; i += 1) {
    i1066.push( i1067[i + 0] );
  }
  i1062.pptrCurveMapping = i1066
  return i1062
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font"] = function (request, data, root) {
  var i1068 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font' )
  var i1069 = data
  i1068.name = i1069[0]
  i1068.ascent = i1069[1]
  i1068.originalLineHeight = i1069[2]
  i1068.fontSize = i1069[3]
  var i1071 = i1069[4]
  var i1070 = []
  for(var i = 0; i < i1071.length; i += 1) {
    i1070.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo', i1071[i + 0]) );
  }
  i1068.characterInfo = i1070
  request.r(i1069[5], i1069[6], 0, i1068, 'texture')
  i1068.originalFontSize = i1069[7]
  return i1068
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo"] = function (request, data, root) {
  var i1074 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo' )
  var i1075 = data
  i1074.index = i1075[0]
  i1074.advance = i1075[1]
  i1074.bearing = i1075[2]
  i1074.glyphWidth = i1075[3]
  i1074.glyphHeight = i1075[4]
  i1074.minX = i1075[5]
  i1074.maxX = i1075[6]
  i1074.minY = i1075[7]
  i1074.maxY = i1075[8]
  i1074.uvBottomLeftX = i1075[9]
  i1074.uvBottomLeftY = i1075[10]
  i1074.uvBottomRightX = i1075[11]
  i1074.uvBottomRightY = i1075[12]
  i1074.uvTopLeftX = i1075[13]
  i1074.uvTopLeftY = i1075[14]
  i1074.uvTopRightX = i1075[15]
  i1074.uvTopRightY = i1075[16]
  return i1074
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController"] = function (request, data, root) {
  var i1076 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController' )
  var i1077 = data
  i1076.name = i1077[0]
  var i1079 = i1077[1]
  var i1078 = []
  for(var i = 0; i < i1079.length; i += 1) {
    i1078.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer', i1079[i + 0]) );
  }
  i1076.layers = i1078
  var i1081 = i1077[2]
  var i1080 = []
  for(var i = 0; i < i1081.length; i += 1) {
    i1080.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter', i1081[i + 0]) );
  }
  i1076.parameters = i1080
  i1076.animationClips = i1077[3]
  i1076.avatarUnsupported = i1077[4]
  return i1076
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer"] = function (request, data, root) {
  var i1084 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer' )
  var i1085 = data
  i1084.name = i1085[0]
  i1084.defaultWeight = i1085[1]
  i1084.blendingMode = i1085[2]
  i1084.avatarMask = i1085[3]
  i1084.syncedLayerIndex = i1085[4]
  i1084.syncedLayerAffectsTiming = !!i1085[5]
  i1084.syncedLayers = i1085[6]
  i1084.stateMachine = request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1085[7], i1084.stateMachine)
  return i1084
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine"] = function (request, data, root) {
  var i1086 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine' )
  var i1087 = data
  i1086.id = i1087[0]
  i1086.name = i1087[1]
  i1086.path = i1087[2]
  var i1089 = i1087[3]
  var i1088 = []
  for(var i = 0; i < i1089.length; i += 1) {
    i1088.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState', i1089[i + 0]) );
  }
  i1086.states = i1088
  var i1091 = i1087[4]
  var i1090 = []
  for(var i = 0; i < i1091.length; i += 1) {
    i1090.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine', i1091[i + 0]) );
  }
  i1086.machines = i1090
  var i1093 = i1087[5]
  var i1092 = []
  for(var i = 0; i < i1093.length; i += 1) {
    i1092.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1093[i + 0]) );
  }
  i1086.entryStateTransitions = i1092
  var i1095 = i1087[6]
  var i1094 = []
  for(var i = 0; i < i1095.length; i += 1) {
    i1094.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition', i1095[i + 0]) );
  }
  i1086.exitStateTransitions = i1094
  var i1097 = i1087[7]
  var i1096 = []
  for(var i = 0; i < i1097.length; i += 1) {
    i1096.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1097[i + 0]) );
  }
  i1086.anyStateTransitions = i1096
  i1086.defaultStateId = i1087[8]
  return i1086
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState"] = function (request, data, root) {
  var i1100 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState' )
  var i1101 = data
  i1100.id = i1101[0]
  i1100.name = i1101[1]
  i1100.cycleOffset = i1101[2]
  i1100.cycleOffsetParameter = i1101[3]
  i1100.cycleOffsetParameterActive = !!i1101[4]
  i1100.mirror = !!i1101[5]
  i1100.mirrorParameter = i1101[6]
  i1100.mirrorParameterActive = !!i1101[7]
  i1100.motionId = i1101[8]
  i1100.nameHash = i1101[9]
  i1100.fullPathHash = i1101[10]
  i1100.speed = i1101[11]
  i1100.speedParameter = i1101[12]
  i1100.speedParameterActive = !!i1101[13]
  i1100.tag = i1101[14]
  i1100.tagHash = i1101[15]
  i1100.writeDefaultValues = !!i1101[16]
  var i1103 = i1101[17]
  var i1102 = []
  for(var i = 0; i < i1103.length; i += 2) {
  request.r(i1103[i + 0], i1103[i + 1], 2, i1102, '')
  }
  i1100.behaviours = i1102
  var i1105 = i1101[18]
  var i1104 = []
  for(var i = 0; i < i1105.length; i += 1) {
    i1104.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition', i1105[i + 0]) );
  }
  i1100.transitions = i1104
  return i1100
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition"] = function (request, data, root) {
  var i1110 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition' )
  var i1111 = data
  i1110.fullPath = i1111[0]
  i1110.canTransitionToSelf = !!i1111[1]
  i1110.duration = i1111[2]
  i1110.exitTime = i1111[3]
  i1110.hasExitTime = !!i1111[4]
  i1110.hasFixedDuration = !!i1111[5]
  i1110.interruptionSource = i1111[6]
  i1110.offset = i1111[7]
  i1110.orderedInterruption = !!i1111[8]
  i1110.destinationStateId = i1111[9]
  i1110.isExit = !!i1111[10]
  i1110.mute = !!i1111[11]
  i1110.solo = !!i1111[12]
  var i1113 = i1111[13]
  var i1112 = []
  for(var i = 0; i < i1113.length; i += 1) {
    i1112.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1113[i + 0]) );
  }
  i1110.conditions = i1112
  return i1110
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition"] = function (request, data, root) {
  var i1116 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition' )
  var i1117 = data
  i1116.mode = i1117[0]
  i1116.parameter = i1117[1]
  i1116.threshold = i1117[2]
  return i1116
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition"] = function (request, data, root) {
  var i1122 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition' )
  var i1123 = data
  i1122.destinationStateId = i1123[0]
  i1122.isExit = !!i1123[1]
  i1122.mute = !!i1123[2]
  i1122.solo = !!i1123[3]
  var i1125 = i1123[4]
  var i1124 = []
  for(var i = 0; i < i1125.length; i += 1) {
    i1124.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition', i1125[i + 0]) );
  }
  i1122.conditions = i1124
  return i1122
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter"] = function (request, data, root) {
  var i1128 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter' )
  var i1129 = data
  i1128.defaultBool = !!i1129[0]
  i1128.defaultFloat = i1129[1]
  i1128.defaultInt = i1129[2]
  i1128.name = i1129[3]
  i1128.nameHash = i1129[4]
  i1128.type = i1129[5]
  return i1128
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.TextAsset"] = function (request, data, root) {
  var i1130 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.TextAsset' )
  var i1131 = data
  i1130.name = i1131[0]
  i1130.bytes64 = i1131[1]
  i1130.data = i1131[2]
  return i1130
}

Deserializers["UnityEngine.Rendering.VolumeProfile"] = function (request, data, root) {
  var i1132 = root || request.c( 'UnityEngine.Rendering.VolumeProfile' )
  var i1133 = data
  var i1135 = i1133[0]
  var i1134 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.Rendering.VolumeComponent')))
  for(var i = 0; i < i1135.length; i += 2) {
  request.r(i1135[i + 0], i1135[i + 1], 1, i1134, '')
  }
  i1132.components = i1134
  return i1132
}

Deserializers["UnityEngine.Rendering.Universal.Tonemapping"] = function (request, data, root) {
  var i1138 = root || request.c( 'UnityEngine.Rendering.Universal.Tonemapping' )
  var i1139 = data
  i1138.mode = request.d('UnityEngine.Rendering.Universal.TonemappingModeParameter', i1139[0], i1138.mode)
  i1138.neutralHDRRangeReductionMode = request.d('UnityEngine.Rendering.Universal.NeutralRangeReductionModeParameter', i1139[1], i1138.neutralHDRRangeReductionMode)
  i1138.acesPreset = request.d('UnityEngine.Rendering.Universal.HDRACESPresetParameter', i1139[2], i1138.acesPreset)
  i1138.hueShiftAmount = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1139[3], i1138.hueShiftAmount)
  i1138.detectPaperWhite = request.d('UnityEngine.Rendering.BoolParameter', i1139[4], i1138.detectPaperWhite)
  i1138.paperWhite = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1139[5], i1138.paperWhite)
  i1138.detectBrightnessLimits = request.d('UnityEngine.Rendering.BoolParameter', i1139[6], i1138.detectBrightnessLimits)
  i1138.minNits = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1139[7], i1138.minNits)
  i1138.maxNits = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1139[8], i1138.maxNits)
  i1138.active = !!i1139[9]
  return i1138
}

Deserializers["UnityEngine.Rendering.Universal.TonemappingModeParameter"] = function (request, data, root) {
  var i1140 = root || request.c( 'UnityEngine.Rendering.Universal.TonemappingModeParameter' )
  var i1141 = data
  i1140.m_Value = i1141[0]
  i1140.m_OverrideState = !!i1141[1]
  return i1140
}

Deserializers["UnityEngine.Rendering.Universal.NeutralRangeReductionModeParameter"] = function (request, data, root) {
  var i1142 = root || request.c( 'UnityEngine.Rendering.Universal.NeutralRangeReductionModeParameter' )
  var i1143 = data
  i1142.m_Value = i1143[0]
  i1142.m_OverrideState = !!i1143[1]
  return i1142
}

Deserializers["UnityEngine.Rendering.Universal.HDRACESPresetParameter"] = function (request, data, root) {
  var i1144 = root || request.c( 'UnityEngine.Rendering.Universal.HDRACESPresetParameter' )
  var i1145 = data
  i1144.m_Value = i1145[0]
  i1144.m_OverrideState = !!i1145[1]
  return i1144
}

Deserializers["UnityEngine.Rendering.ClampedFloatParameter"] = function (request, data, root) {
  var i1146 = root || request.c( 'UnityEngine.Rendering.ClampedFloatParameter' )
  var i1147 = data
  i1146.m_Value = i1147[0]
  i1146.m_OverrideState = !!i1147[1]
  return i1146
}

Deserializers["UnityEngine.Rendering.BoolParameter"] = function (request, data, root) {
  var i1148 = root || request.c( 'UnityEngine.Rendering.BoolParameter' )
  var i1149 = data
  i1148.m_Value = !!i1149[0]
  i1148.m_OverrideState = !!i1149[1]
  return i1148
}

Deserializers["UnityEngine.Rendering.Universal.Bloom"] = function (request, data, root) {
  var i1150 = root || request.c( 'UnityEngine.Rendering.Universal.Bloom' )
  var i1151 = data
  i1150.skipIterations = request.d('UnityEngine.Rendering.ClampedIntParameter', i1151[0], i1150.skipIterations)
  i1150.threshold = request.d('UnityEngine.Rendering.MinFloatParameter', i1151[1], i1150.threshold)
  i1150.intensity = request.d('UnityEngine.Rendering.MinFloatParameter', i1151[2], i1150.intensity)
  i1150.scatter = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1151[3], i1150.scatter)
  i1150.clamp = request.d('UnityEngine.Rendering.MinFloatParameter', i1151[4], i1150.clamp)
  i1150.tint = request.d('UnityEngine.Rendering.ColorParameter', i1151[5], i1150.tint)
  i1150.highQualityFiltering = request.d('UnityEngine.Rendering.BoolParameter', i1151[6], i1150.highQualityFiltering)
  i1150.downscale = request.d('UnityEngine.Rendering.Universal.DownscaleParameter', i1151[7], i1150.downscale)
  i1150.maxIterations = request.d('UnityEngine.Rendering.ClampedIntParameter', i1151[8], i1150.maxIterations)
  i1150.dirtTexture = request.d('UnityEngine.Rendering.TextureParameter', i1151[9], i1150.dirtTexture)
  i1150.dirtIntensity = request.d('UnityEngine.Rendering.MinFloatParameter', i1151[10], i1150.dirtIntensity)
  i1150.active = !!i1151[11]
  return i1150
}

Deserializers["UnityEngine.Rendering.ClampedIntParameter"] = function (request, data, root) {
  var i1152 = root || request.c( 'UnityEngine.Rendering.ClampedIntParameter' )
  var i1153 = data
  i1152.m_Value = i1153[0]
  i1152.m_OverrideState = !!i1153[1]
  return i1152
}

Deserializers["UnityEngine.Rendering.MinFloatParameter"] = function (request, data, root) {
  var i1154 = root || request.c( 'UnityEngine.Rendering.MinFloatParameter' )
  var i1155 = data
  i1154.m_Value = i1155[0]
  i1154.m_OverrideState = !!i1155[1]
  return i1154
}

Deserializers["UnityEngine.Rendering.ColorParameter"] = function (request, data, root) {
  var i1156 = root || request.c( 'UnityEngine.Rendering.ColorParameter' )
  var i1157 = data
  i1156.m_Value = new pc.Color(i1157[0], i1157[1], i1157[2], i1157[3])
  i1156.m_OverrideState = !!i1157[4]
  return i1156
}

Deserializers["UnityEngine.Rendering.Universal.DownscaleParameter"] = function (request, data, root) {
  var i1158 = root || request.c( 'UnityEngine.Rendering.Universal.DownscaleParameter' )
  var i1159 = data
  i1158.m_Value = i1159[0]
  i1158.m_OverrideState = !!i1159[1]
  return i1158
}

Deserializers["UnityEngine.Rendering.TextureParameter"] = function (request, data, root) {
  var i1160 = root || request.c( 'UnityEngine.Rendering.TextureParameter' )
  var i1161 = data
  i1160.dimension = i1161[0]
  request.r(i1161[1], i1161[2], 0, i1160, 'm_Value')
  i1160.m_OverrideState = !!i1161[3]
  return i1160
}

Deserializers["UnityEngine.Rendering.Universal.MotionBlur"] = function (request, data, root) {
  var i1162 = root || request.c( 'UnityEngine.Rendering.Universal.MotionBlur' )
  var i1163 = data
  i1162.mode = request.d('UnityEngine.Rendering.Universal.MotionBlurModeParameter', i1163[0], i1162.mode)
  i1162.quality = request.d('UnityEngine.Rendering.Universal.MotionBlurQualityParameter', i1163[1], i1162.quality)
  i1162.intensity = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1163[2], i1162.intensity)
  i1162.clamp = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1163[3], i1162.clamp)
  i1162.active = !!i1163[4]
  return i1162
}

Deserializers["UnityEngine.Rendering.Universal.MotionBlurModeParameter"] = function (request, data, root) {
  var i1164 = root || request.c( 'UnityEngine.Rendering.Universal.MotionBlurModeParameter' )
  var i1165 = data
  i1164.m_Value = i1165[0]
  i1164.m_OverrideState = !!i1165[1]
  return i1164
}

Deserializers["UnityEngine.Rendering.Universal.MotionBlurQualityParameter"] = function (request, data, root) {
  var i1166 = root || request.c( 'UnityEngine.Rendering.Universal.MotionBlurQualityParameter' )
  var i1167 = data
  i1166.m_Value = i1167[0]
  i1166.m_OverrideState = !!i1167[1]
  return i1166
}

Deserializers["UnityEngine.Rendering.Universal.Vignette"] = function (request, data, root) {
  var i1168 = root || request.c( 'UnityEngine.Rendering.Universal.Vignette' )
  var i1169 = data
  i1168.color = request.d('UnityEngine.Rendering.ColorParameter', i1169[0], i1168.color)
  i1168.center = request.d('UnityEngine.Rendering.Vector2Parameter', i1169[1], i1168.center)
  i1168.intensity = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1169[2], i1168.intensity)
  i1168.smoothness = request.d('UnityEngine.Rendering.ClampedFloatParameter', i1169[3], i1168.smoothness)
  i1168.rounded = request.d('UnityEngine.Rendering.BoolParameter', i1169[4], i1168.rounded)
  i1168.active = !!i1169[5]
  return i1168
}

Deserializers["UnityEngine.Rendering.Vector2Parameter"] = function (request, data, root) {
  var i1170 = root || request.c( 'UnityEngine.Rendering.Vector2Parameter' )
  var i1171 = data
  i1170.m_Value = new pc.Vec2( i1171[0], i1171[1] )
  i1170.m_OverrideState = !!i1171[2]
  return i1170
}

Deserializers["TMPro.TMP_FontAsset"] = function (request, data, root) {
  var i1172 = root || request.c( 'TMPro.TMP_FontAsset' )
  var i1173 = data
  request.r(i1173[0], i1173[1], 0, i1172, 'atlas')
  i1172.normalStyle = i1173[2]
  i1172.normalSpacingOffset = i1173[3]
  i1172.boldStyle = i1173[4]
  i1172.boldSpacing = i1173[5]
  i1172.italicStyle = i1173[6]
  i1172.tabSize = i1173[7]
  i1172.hashCode = i1173[8]
  request.r(i1173[9], i1173[10], 0, i1172, 'material')
  i1172.materialHashCode = i1173[11]
  i1172.m_Version = i1173[12]
  i1172.m_SourceFontFileGUID = i1173[13]
  request.r(i1173[14], i1173[15], 0, i1172, 'm_SourceFontFile_EditorRef')
  request.r(i1173[16], i1173[17], 0, i1172, 'm_SourceFontFile')
  i1172.m_AtlasPopulationMode = i1173[18]
  i1172.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1173[19], i1172.m_FaceInfo)
  var i1175 = i1173[20]
  var i1174 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.Glyph')))
  for(var i = 0; i < i1175.length; i += 1) {
    i1174.add(request.d('UnityEngine.TextCore.Glyph', i1175[i + 0]));
  }
  i1172.m_GlyphTable = i1174
  var i1177 = i1173[21]
  var i1176 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Character')))
  for(var i = 0; i < i1177.length; i += 1) {
    i1176.add(request.d('TMPro.TMP_Character', i1177[i + 0]));
  }
  i1172.m_CharacterTable = i1176
  var i1179 = i1173[22]
  var i1178 = []
  for(var i = 0; i < i1179.length; i += 2) {
  request.r(i1179[i + 0], i1179[i + 1], 2, i1178, '')
  }
  i1172.m_AtlasTextures = i1178
  i1172.m_AtlasTextureIndex = i1173[23]
  i1172.m_IsMultiAtlasTexturesEnabled = !!i1173[24]
  i1172.m_ClearDynamicDataOnBuild = !!i1173[25]
  var i1181 = i1173[26]
  var i1180 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1181.length; i += 1) {
    i1180.add(request.d('UnityEngine.TextCore.GlyphRect', i1181[i + 0]));
  }
  i1172.m_UsedGlyphRects = i1180
  var i1183 = i1173[27]
  var i1182 = new (System.Collections.Generic.List$1(Bridge.ns('UnityEngine.TextCore.GlyphRect')))
  for(var i = 0; i < i1183.length; i += 1) {
    i1182.add(request.d('UnityEngine.TextCore.GlyphRect', i1183[i + 0]));
  }
  i1172.m_FreeGlyphRects = i1182
  i1172.m_fontInfo = request.d('TMPro.FaceInfo_Legacy', i1173[28], i1172.m_fontInfo)
  i1172.m_AtlasWidth = i1173[29]
  i1172.m_AtlasHeight = i1173[30]
  i1172.m_AtlasPadding = i1173[31]
  i1172.m_AtlasRenderMode = i1173[32]
  var i1185 = i1173[33]
  var i1184 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Glyph')))
  for(var i = 0; i < i1185.length; i += 1) {
    i1184.add(request.d('TMPro.TMP_Glyph', i1185[i + 0]));
  }
  i1172.m_glyphInfoList = i1184
  i1172.m_KerningTable = request.d('TMPro.KerningTable', i1173[34], i1172.m_KerningTable)
  i1172.m_FontFeatureTable = request.d('TMPro.TMP_FontFeatureTable', i1173[35], i1172.m_FontFeatureTable)
  var i1187 = i1173[36]
  var i1186 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1187.length; i += 2) {
  request.r(i1187[i + 0], i1187[i + 1], 1, i1186, '')
  }
  i1172.fallbackFontAssets = i1186
  var i1189 = i1173[37]
  var i1188 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1189.length; i += 2) {
  request.r(i1189[i + 0], i1189[i + 1], 1, i1188, '')
  }
  i1172.m_FallbackFontAssetTable = i1188
  i1172.m_CreationSettings = request.d('TMPro.FontAssetCreationSettings', i1173[38], i1172.m_CreationSettings)
  var i1191 = i1173[39]
  var i1190 = []
  for(var i = 0; i < i1191.length; i += 1) {
    i1190.push( request.d('TMPro.TMP_FontWeightPair', i1191[i + 0]) );
  }
  i1172.m_FontWeightTable = i1190
  var i1193 = i1173[40]
  var i1192 = []
  for(var i = 0; i < i1193.length; i += 1) {
    i1192.push( request.d('TMPro.TMP_FontWeightPair', i1193[i + 0]) );
  }
  i1172.fontWeights = i1192
  return i1172
}

Deserializers["UnityEngine.TextCore.FaceInfo"] = function (request, data, root) {
  var i1194 = root || request.c( 'UnityEngine.TextCore.FaceInfo' )
  var i1195 = data
  i1194.m_FaceIndex = i1195[0]
  i1194.m_FamilyName = i1195[1]
  i1194.m_StyleName = i1195[2]
  i1194.m_PointSize = i1195[3]
  i1194.m_Scale = i1195[4]
  i1194.m_UnitsPerEM = i1195[5]
  i1194.m_LineHeight = i1195[6]
  i1194.m_AscentLine = i1195[7]
  i1194.m_CapLine = i1195[8]
  i1194.m_MeanLine = i1195[9]
  i1194.m_Baseline = i1195[10]
  i1194.m_DescentLine = i1195[11]
  i1194.m_SuperscriptOffset = i1195[12]
  i1194.m_SuperscriptSize = i1195[13]
  i1194.m_SubscriptOffset = i1195[14]
  i1194.m_SubscriptSize = i1195[15]
  i1194.m_UnderlineOffset = i1195[16]
  i1194.m_UnderlineThickness = i1195[17]
  i1194.m_StrikethroughOffset = i1195[18]
  i1194.m_StrikethroughThickness = i1195[19]
  i1194.m_TabWidth = i1195[20]
  return i1194
}

Deserializers["UnityEngine.TextCore.Glyph"] = function (request, data, root) {
  var i1198 = root || request.c( 'UnityEngine.TextCore.Glyph' )
  var i1199 = data
  i1198.m_Index = i1199[0]
  i1198.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1199[1], i1198.m_Metrics)
  i1198.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1199[2], i1198.m_GlyphRect)
  i1198.m_Scale = i1199[3]
  i1198.m_AtlasIndex = i1199[4]
  i1198.m_ClassDefinitionType = i1199[5]
  return i1198
}

Deserializers["UnityEngine.TextCore.GlyphMetrics"] = function (request, data, root) {
  var i1200 = root || request.c( 'UnityEngine.TextCore.GlyphMetrics' )
  var i1201 = data
  i1200.m_Width = i1201[0]
  i1200.m_Height = i1201[1]
  i1200.m_HorizontalBearingX = i1201[2]
  i1200.m_HorizontalBearingY = i1201[3]
  i1200.m_HorizontalAdvance = i1201[4]
  return i1200
}

Deserializers["UnityEngine.TextCore.GlyphRect"] = function (request, data, root) {
  var i1202 = root || request.c( 'UnityEngine.TextCore.GlyphRect' )
  var i1203 = data
  i1202.m_X = i1203[0]
  i1202.m_Y = i1203[1]
  i1202.m_Width = i1203[2]
  i1202.m_Height = i1203[3]
  return i1202
}

Deserializers["TMPro.TMP_Character"] = function (request, data, root) {
  var i1206 = root || request.c( 'TMPro.TMP_Character' )
  var i1207 = data
  i1206.m_ElementType = i1207[0]
  i1206.m_Unicode = i1207[1]
  i1206.m_GlyphIndex = i1207[2]
  i1206.m_Scale = i1207[3]
  return i1206
}

Deserializers["TMPro.FaceInfo_Legacy"] = function (request, data, root) {
  var i1212 = root || request.c( 'TMPro.FaceInfo_Legacy' )
  var i1213 = data
  i1212.Name = i1213[0]
  i1212.PointSize = i1213[1]
  i1212.Scale = i1213[2]
  i1212.CharacterCount = i1213[3]
  i1212.LineHeight = i1213[4]
  i1212.Baseline = i1213[5]
  i1212.Ascender = i1213[6]
  i1212.CapHeight = i1213[7]
  i1212.Descender = i1213[8]
  i1212.CenterLine = i1213[9]
  i1212.SuperscriptOffset = i1213[10]
  i1212.SubscriptOffset = i1213[11]
  i1212.SubSize = i1213[12]
  i1212.Underline = i1213[13]
  i1212.UnderlineThickness = i1213[14]
  i1212.strikethrough = i1213[15]
  i1212.strikethroughThickness = i1213[16]
  i1212.TabWidth = i1213[17]
  i1212.Padding = i1213[18]
  i1212.AtlasWidth = i1213[19]
  i1212.AtlasHeight = i1213[20]
  return i1212
}

Deserializers["TMPro.TMP_Glyph"] = function (request, data, root) {
  var i1216 = root || request.c( 'TMPro.TMP_Glyph' )
  var i1217 = data
  i1216.id = i1217[0]
  i1216.x = i1217[1]
  i1216.y = i1217[2]
  i1216.width = i1217[3]
  i1216.height = i1217[4]
  i1216.xOffset = i1217[5]
  i1216.yOffset = i1217[6]
  i1216.xAdvance = i1217[7]
  i1216.scale = i1217[8]
  return i1216
}

Deserializers["TMPro.KerningTable"] = function (request, data, root) {
  var i1218 = root || request.c( 'TMPro.KerningTable' )
  var i1219 = data
  var i1221 = i1219[0]
  var i1220 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.KerningPair')))
  for(var i = 0; i < i1221.length; i += 1) {
    i1220.add(request.d('TMPro.KerningPair', i1221[i + 0]));
  }
  i1218.kerningPairs = i1220
  return i1218
}

Deserializers["TMPro.KerningPair"] = function (request, data, root) {
  var i1224 = root || request.c( 'TMPro.KerningPair' )
  var i1225 = data
  i1224.xOffset = i1225[0]
  i1224.m_FirstGlyph = i1225[1]
  i1224.m_FirstGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1225[2], i1224.m_FirstGlyphAdjustments)
  i1224.m_SecondGlyph = i1225[3]
  i1224.m_SecondGlyphAdjustments = request.d('TMPro.GlyphValueRecord_Legacy', i1225[4], i1224.m_SecondGlyphAdjustments)
  i1224.m_IgnoreSpacingAdjustments = !!i1225[5]
  return i1224
}

Deserializers["TMPro.TMP_FontFeatureTable"] = function (request, data, root) {
  var i1226 = root || request.c( 'TMPro.TMP_FontFeatureTable' )
  var i1227 = data
  var i1229 = i1227[0]
  var i1228 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_GlyphPairAdjustmentRecord')))
  for(var i = 0; i < i1229.length; i += 1) {
    i1228.add(request.d('TMPro.TMP_GlyphPairAdjustmentRecord', i1229[i + 0]));
  }
  i1226.m_GlyphPairAdjustmentRecords = i1228
  return i1226
}

Deserializers["TMPro.TMP_GlyphPairAdjustmentRecord"] = function (request, data, root) {
  var i1232 = root || request.c( 'TMPro.TMP_GlyphPairAdjustmentRecord' )
  var i1233 = data
  i1232.m_FirstAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i1233[0], i1232.m_FirstAdjustmentRecord)
  i1232.m_SecondAdjustmentRecord = request.d('TMPro.TMP_GlyphAdjustmentRecord', i1233[1], i1232.m_SecondAdjustmentRecord)
  i1232.m_FeatureLookupFlags = i1233[2]
  return i1232
}

Deserializers["TMPro.TMP_GlyphAdjustmentRecord"] = function (request, data, root) {
  var i1234 = root || request.c( 'TMPro.TMP_GlyphAdjustmentRecord' )
  var i1235 = data
  i1234.m_GlyphIndex = i1235[0]
  i1234.m_GlyphValueRecord = request.d('TMPro.TMP_GlyphValueRecord', i1235[1], i1234.m_GlyphValueRecord)
  return i1234
}

Deserializers["TMPro.TMP_GlyphValueRecord"] = function (request, data, root) {
  var i1236 = root || request.c( 'TMPro.TMP_GlyphValueRecord' )
  var i1237 = data
  i1236.m_XPlacement = i1237[0]
  i1236.m_YPlacement = i1237[1]
  i1236.m_XAdvance = i1237[2]
  i1236.m_YAdvance = i1237[3]
  return i1236
}

Deserializers["TMPro.FontAssetCreationSettings"] = function (request, data, root) {
  var i1240 = root || request.c( 'TMPro.FontAssetCreationSettings' )
  var i1241 = data
  i1240.sourceFontFileName = i1241[0]
  i1240.sourceFontFileGUID = i1241[1]
  i1240.pointSizeSamplingMode = i1241[2]
  i1240.pointSize = i1241[3]
  i1240.padding = i1241[4]
  i1240.packingMode = i1241[5]
  i1240.atlasWidth = i1241[6]
  i1240.atlasHeight = i1241[7]
  i1240.characterSetSelectionMode = i1241[8]
  i1240.characterSequence = i1241[9]
  i1240.referencedFontAssetGUID = i1241[10]
  i1240.referencedTextAssetGUID = i1241[11]
  i1240.fontStyle = i1241[12]
  i1240.fontStyleModifier = i1241[13]
  i1240.renderMode = i1241[14]
  i1240.includeFontFeatures = !!i1241[15]
  return i1240
}

Deserializers["TMPro.TMP_FontWeightPair"] = function (request, data, root) {
  var i1244 = root || request.c( 'TMPro.TMP_FontWeightPair' )
  var i1245 = data
  request.r(i1245[0], i1245[1], 0, i1244, 'regularTypeface')
  request.r(i1245[2], i1245[3], 0, i1244, 'italicTypeface')
  return i1244
}

Deserializers["UnityEngine.InputSystem.InputActionAsset"] = function (request, data, root) {
  var i1246 = root || request.c( 'UnityEngine.InputSystem.InputActionAsset' )
  var i1247 = data
  var i1249 = i1247[0]
  var i1248 = []
  for(var i = 0; i < i1249.length; i += 1) {
    i1248.push( request.d('UnityEngine.InputSystem.InputActionMap', i1249[i + 0]) );
  }
  i1246.m_ActionMaps = i1248
  var i1251 = i1247[1]
  var i1250 = []
  for(var i = 0; i < i1251.length; i += 1) {
    i1250.push( request.d('UnityEngine.InputSystem.InputControlScheme', i1251[i + 0]) );
  }
  i1246.m_ControlSchemes = i1250
  i1246.m_IsProjectWide = !!i1247[2]
  return i1246
}

Deserializers["UnityEngine.InputSystem.InputActionMap"] = function (request, data, root) {
  var i1254 = root || request.c( 'UnityEngine.InputSystem.InputActionMap' )
  var i1255 = data
  i1254.m_Name = i1255[0]
  i1254.m_Id = i1255[1]
  request.r(i1255[2], i1255[3], 0, i1254, 'm_Asset')
  var i1257 = i1255[4]
  var i1256 = []
  for(var i = 0; i < i1257.length; i += 1) {
    i1256.push( request.d('UnityEngine.InputSystem.InputAction', i1257[i + 0]) );
  }
  i1254.m_Actions = i1256
  var i1259 = i1255[5]
  var i1258 = []
  for(var i = 0; i < i1259.length; i += 1) {
    i1258.push( request.d('UnityEngine.InputSystem.InputBinding', i1259[i + 0]) );
  }
  i1254.m_Bindings = i1258
  return i1254
}

Deserializers["UnityEngine.InputSystem.InputAction"] = function (request, data, root) {
  var i1262 = root || request.c( 'UnityEngine.InputSystem.InputAction' )
  var i1263 = data
  i1262.m_Name = i1263[0]
  i1262.m_Type = i1263[1]
  i1262.m_ExpectedControlType = i1263[2]
  i1262.m_Id = i1263[3]
  i1262.m_Processors = i1263[4]
  i1262.m_Interactions = i1263[5]
  var i1265 = i1263[6]
  var i1264 = []
  for(var i = 0; i < i1265.length; i += 1) {
    i1264.push( request.d('UnityEngine.InputSystem.InputBinding', i1265[i + 0]) );
  }
  i1262.m_SingletonActionBindings = i1264
  i1262.m_Flags = i1263[7]
  return i1262
}

Deserializers["UnityEngine.InputSystem.InputBinding"] = function (request, data, root) {
  var i1268 = root || request.c( 'UnityEngine.InputSystem.InputBinding' )
  var i1269 = data
  i1268.m_Name = i1269[0]
  i1268.m_Id = i1269[1]
  i1268.m_Path = i1269[2]
  i1268.m_Interactions = i1269[3]
  i1268.m_Processors = i1269[4]
  i1268.m_Groups = i1269[5]
  i1268.m_Action = i1269[6]
  i1268.m_Flags = i1269[7]
  return i1268
}

Deserializers["UnityEngine.InputSystem.InputControlScheme"] = function (request, data, root) {
  var i1272 = root || request.c( 'UnityEngine.InputSystem.InputControlScheme' )
  var i1273 = data
  i1272.m_Name = i1273[0]
  i1272.m_BindingGroup = i1273[1]
  var i1275 = i1273[2]
  var i1274 = []
  for(var i = 0; i < i1275.length; i += 1) {
    i1274.push( request.d('UnityEngine.InputSystem.InputControlScheme+DeviceRequirement', i1275[i + 0]) );
  }
  i1272.m_DeviceRequirements = i1274
  return i1272
}

Deserializers["UnityEngine.InputSystem.InputControlScheme+DeviceRequirement"] = function (request, data, root) {
  var i1278 = root || request.c( 'UnityEngine.InputSystem.InputControlScheme+DeviceRequirement' )
  var i1279 = data
  i1278.m_ControlPath = i1279[0]
  i1278.m_Flags = i1279[1]
  return i1278
}

Deserializers["UnityEngine.InputSystem.InputActionReference"] = function (request, data, root) {
  var i1280 = root || request.c( 'UnityEngine.InputSystem.InputActionReference' )
  var i1281 = data
  request.r(i1281[0], i1281[1], 0, i1280, 'm_Asset')
  i1280.m_ActionId = i1281[2]
  return i1280
}

Deserializers["DG.Tweening.Core.DOTweenSettings"] = function (request, data, root) {
  var i1282 = root || request.c( 'DG.Tweening.Core.DOTweenSettings' )
  var i1283 = data
  i1282.useSafeMode = !!i1283[0]
  i1282.safeModeOptions = request.d('DG.Tweening.Core.DOTweenSettings+SafeModeOptions', i1283[1], i1282.safeModeOptions)
  i1282.timeScale = i1283[2]
  i1282.unscaledTimeScale = i1283[3]
  i1282.useSmoothDeltaTime = !!i1283[4]
  i1282.maxSmoothUnscaledTime = i1283[5]
  i1282.rewindCallbackMode = i1283[6]
  i1282.showUnityEditorReport = !!i1283[7]
  i1282.logBehaviour = i1283[8]
  i1282.drawGizmos = !!i1283[9]
  i1282.defaultRecyclable = !!i1283[10]
  i1282.defaultAutoPlay = i1283[11]
  i1282.defaultUpdateType = i1283[12]
  i1282.defaultTimeScaleIndependent = !!i1283[13]
  i1282.defaultEaseType = i1283[14]
  i1282.defaultEaseOvershootOrAmplitude = i1283[15]
  i1282.defaultEasePeriod = i1283[16]
  i1282.defaultAutoKill = !!i1283[17]
  i1282.defaultLoopType = i1283[18]
  i1282.debugMode = !!i1283[19]
  i1282.debugStoreTargetId = !!i1283[20]
  i1282.showPreviewPanel = !!i1283[21]
  i1282.storeSettingsLocation = i1283[22]
  i1282.modules = request.d('DG.Tweening.Core.DOTweenSettings+ModulesSetup', i1283[23], i1282.modules)
  i1282.createASMDEF = !!i1283[24]
  i1282.showPlayingTweens = !!i1283[25]
  i1282.showPausedTweens = !!i1283[26]
  return i1282
}

Deserializers["DG.Tweening.Core.DOTweenSettings+SafeModeOptions"] = function (request, data, root) {
  var i1284 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+SafeModeOptions' )
  var i1285 = data
  i1284.logBehaviour = i1285[0]
  i1284.nestedTweenFailureBehaviour = i1285[1]
  return i1284
}

Deserializers["DG.Tweening.Core.DOTweenSettings+ModulesSetup"] = function (request, data, root) {
  var i1286 = root || request.c( 'DG.Tweening.Core.DOTweenSettings+ModulesSetup' )
  var i1287 = data
  i1286.showPanel = !!i1287[0]
  i1286.audioEnabled = !!i1287[1]
  i1286.physicsEnabled = !!i1287[2]
  i1286.physics2DEnabled = !!i1287[3]
  i1286.spriteEnabled = !!i1287[4]
  i1286.uiEnabled = !!i1287[5]
  i1286.textMeshProEnabled = !!i1287[6]
  i1286.tk2DEnabled = !!i1287[7]
  i1286.deAudioEnabled = !!i1287[8]
  i1286.deUnityExtendedEnabled = !!i1287[9]
  i1286.epoOutlineEnabled = !!i1287[10]
  return i1286
}

Deserializers["TMPro.TMP_Settings"] = function (request, data, root) {
  var i1288 = root || request.c( 'TMPro.TMP_Settings' )
  var i1289 = data
  i1288.m_enableWordWrapping = !!i1289[0]
  i1288.m_enableKerning = !!i1289[1]
  i1288.m_enableExtraPadding = !!i1289[2]
  i1288.m_enableTintAllSprites = !!i1289[3]
  i1288.m_enableParseEscapeCharacters = !!i1289[4]
  i1288.m_EnableRaycastTarget = !!i1289[5]
  i1288.m_GetFontFeaturesAtRuntime = !!i1289[6]
  i1288.m_missingGlyphCharacter = i1289[7]
  i1288.m_warningsDisabled = !!i1289[8]
  request.r(i1289[9], i1289[10], 0, i1288, 'm_defaultFontAsset')
  i1288.m_defaultFontAssetPath = i1289[11]
  i1288.m_defaultFontSize = i1289[12]
  i1288.m_defaultAutoSizeMinRatio = i1289[13]
  i1288.m_defaultAutoSizeMaxRatio = i1289[14]
  i1288.m_defaultTextMeshProTextContainerSize = new pc.Vec2( i1289[15], i1289[16] )
  i1288.m_defaultTextMeshProUITextContainerSize = new pc.Vec2( i1289[17], i1289[18] )
  i1288.m_autoSizeTextContainer = !!i1289[19]
  i1288.m_IsTextObjectScaleStatic = !!i1289[20]
  var i1291 = i1289[21]
  var i1290 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_FontAsset')))
  for(var i = 0; i < i1291.length; i += 2) {
  request.r(i1291[i + 0], i1291[i + 1], 1, i1290, '')
  }
  i1288.m_fallbackFontAssets = i1290
  i1288.m_matchMaterialPreset = !!i1289[22]
  request.r(i1289[23], i1289[24], 0, i1288, 'm_defaultSpriteAsset')
  i1288.m_defaultSpriteAssetPath = i1289[25]
  i1288.m_enableEmojiSupport = !!i1289[26]
  i1288.m_MissingCharacterSpriteUnicode = i1289[27]
  i1288.m_defaultColorGradientPresetsPath = i1289[28]
  request.r(i1289[29], i1289[30], 0, i1288, 'm_defaultStyleSheet')
  i1288.m_StyleSheetsResourcePath = i1289[31]
  request.r(i1289[32], i1289[33], 0, i1288, 'm_leadingCharacters')
  request.r(i1289[34], i1289[35], 0, i1288, 'm_followingCharacters')
  i1288.m_UseModernHangulLineBreakingRules = !!i1289[36]
  return i1288
}

Deserializers["TMPro.TMP_SpriteAsset"] = function (request, data, root) {
  var i1292 = root || request.c( 'TMPro.TMP_SpriteAsset' )
  var i1293 = data
  request.r(i1293[0], i1293[1], 0, i1292, 'spriteSheet')
  var i1295 = i1293[2]
  var i1294 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Sprite')))
  for(var i = 0; i < i1295.length; i += 1) {
    i1294.add(request.d('TMPro.TMP_Sprite', i1295[i + 0]));
  }
  i1292.spriteInfoList = i1294
  var i1297 = i1293[3]
  var i1296 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteAsset')))
  for(var i = 0; i < i1297.length; i += 2) {
  request.r(i1297[i + 0], i1297[i + 1], 1, i1296, '')
  }
  i1292.fallbackSpriteAssets = i1296
  i1292.hashCode = i1293[4]
  request.r(i1293[5], i1293[6], 0, i1292, 'material')
  i1292.materialHashCode = i1293[7]
  i1292.m_Version = i1293[8]
  i1292.m_FaceInfo = request.d('UnityEngine.TextCore.FaceInfo', i1293[9], i1292.m_FaceInfo)
  var i1299 = i1293[10]
  var i1298 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteCharacter')))
  for(var i = 0; i < i1299.length; i += 1) {
    i1298.add(request.d('TMPro.TMP_SpriteCharacter', i1299[i + 0]));
  }
  i1292.m_SpriteCharacterTable = i1298
  var i1301 = i1293[11]
  var i1300 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_SpriteGlyph')))
  for(var i = 0; i < i1301.length; i += 1) {
    i1300.add(request.d('TMPro.TMP_SpriteGlyph', i1301[i + 0]));
  }
  i1292.m_SpriteGlyphTable = i1300
  return i1292
}

Deserializers["TMPro.TMP_Sprite"] = function (request, data, root) {
  var i1304 = root || request.c( 'TMPro.TMP_Sprite' )
  var i1305 = data
  i1304.name = i1305[0]
  i1304.hashCode = i1305[1]
  i1304.unicode = i1305[2]
  i1304.pivot = new pc.Vec2( i1305[3], i1305[4] )
  request.r(i1305[5], i1305[6], 0, i1304, 'sprite')
  i1304.id = i1305[7]
  i1304.x = i1305[8]
  i1304.y = i1305[9]
  i1304.width = i1305[10]
  i1304.height = i1305[11]
  i1304.xOffset = i1305[12]
  i1304.yOffset = i1305[13]
  i1304.xAdvance = i1305[14]
  i1304.scale = i1305[15]
  return i1304
}

Deserializers["TMPro.TMP_SpriteCharacter"] = function (request, data, root) {
  var i1310 = root || request.c( 'TMPro.TMP_SpriteCharacter' )
  var i1311 = data
  i1310.m_Name = i1311[0]
  i1310.m_HashCode = i1311[1]
  i1310.m_ElementType = i1311[2]
  i1310.m_Unicode = i1311[3]
  i1310.m_GlyphIndex = i1311[4]
  i1310.m_Scale = i1311[5]
  return i1310
}

Deserializers["TMPro.TMP_SpriteGlyph"] = function (request, data, root) {
  var i1314 = root || request.c( 'TMPro.TMP_SpriteGlyph' )
  var i1315 = data
  request.r(i1315[0], i1315[1], 0, i1314, 'sprite')
  i1314.m_Index = i1315[2]
  i1314.m_Metrics = request.d('UnityEngine.TextCore.GlyphMetrics', i1315[3], i1314.m_Metrics)
  i1314.m_GlyphRect = request.d('UnityEngine.TextCore.GlyphRect', i1315[4], i1314.m_GlyphRect)
  i1314.m_Scale = i1315[5]
  i1314.m_AtlasIndex = i1315[6]
  i1314.m_ClassDefinitionType = i1315[7]
  return i1314
}

Deserializers["TMPro.TMP_StyleSheet"] = function (request, data, root) {
  var i1316 = root || request.c( 'TMPro.TMP_StyleSheet' )
  var i1317 = data
  var i1319 = i1317[0]
  var i1318 = new (System.Collections.Generic.List$1(Bridge.ns('TMPro.TMP_Style')))
  for(var i = 0; i < i1319.length; i += 1) {
    i1318.add(request.d('TMPro.TMP_Style', i1319[i + 0]));
  }
  i1316.m_StyleList = i1318
  return i1316
}

Deserializers["TMPro.TMP_Style"] = function (request, data, root) {
  var i1322 = root || request.c( 'TMPro.TMP_Style' )
  var i1323 = data
  i1322.m_Name = i1323[0]
  i1322.m_HashCode = i1323[1]
  i1322.m_OpeningDefinition = i1323[2]
  i1322.m_ClosingDefinition = i1323[3]
  i1322.m_OpeningTagArray = i1323[4]
  i1322.m_ClosingTagArray = i1323[5]
  i1322.m_OpeningTagUnicodeArray = i1323[6]
  i1322.m_ClosingTagUnicodeArray = i1323[7]
  return i1322
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources"] = function (request, data, root) {
  var i1324 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources' )
  var i1325 = data
  var i1327 = i1325[0]
  var i1326 = []
  for(var i = 0; i < i1327.length; i += 1) {
    i1326.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.Resources+File', i1327[i + 0]) );
  }
  i1324.files = i1326
  i1324.componentToPrefabIds = i1325[1]
  return i1324
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Resources+File"] = function (request, data, root) {
  var i1330 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Resources+File' )
  var i1331 = data
  i1330.path = i1331[0]
  request.r(i1331[1], i1331[2], 0, i1330, 'unityObject')
  return i1330
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings"] = function (request, data, root) {
  var i1332 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings' )
  var i1333 = data
  var i1335 = i1333[0]
  var i1334 = []
  for(var i = 0; i < i1335.length; i += 1) {
    i1334.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder', i1335[i + 0]) );
  }
  i1332.scriptsExecutionOrder = i1334
  var i1337 = i1333[1]
  var i1336 = []
  for(var i = 0; i < i1337.length; i += 1) {
    i1336.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer', i1337[i + 0]) );
  }
  i1332.sortingLayers = i1336
  var i1339 = i1333[2]
  var i1338 = []
  for(var i = 0; i < i1339.length; i += 1) {
    i1338.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer', i1339[i + 0]) );
  }
  i1332.cullingLayers = i1338
  i1332.timeSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings', i1333[3], i1332.timeSettings)
  i1332.physicsSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings', i1333[4], i1332.physicsSettings)
  i1332.physics2DSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings', i1333[5], i1332.physics2DSettings)
  i1332.qualitySettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1333[6], i1332.qualitySettings)
  i1332.enableRealtimeShadows = !!i1333[7]
  i1332.enableAutoInstancing = !!i1333[8]
  i1332.enableStaticBatching = !!i1333[9]
  i1332.enableDynamicBatching = !!i1333[10]
  i1332.usePreservativeDynamicBatching = !!i1333[11]
  i1332.lightmapEncodingQuality = i1333[12]
  i1332.desiredColorSpace = i1333[13]
  var i1341 = i1333[14]
  var i1340 = []
  for(var i = 0; i < i1341.length; i += 1) {
    i1340.push( i1341[i + 0] );
  }
  i1332.allTags = i1340
  return i1332
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder"] = function (request, data, root) {
  var i1344 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder' )
  var i1345 = data
  i1344.name = i1345[0]
  i1344.value = i1345[1]
  return i1344
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer"] = function (request, data, root) {
  var i1348 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer' )
  var i1349 = data
  i1348.id = i1349[0]
  i1348.name = i1349[1]
  i1348.value = i1349[2]
  return i1348
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer"] = function (request, data, root) {
  var i1352 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer' )
  var i1353 = data
  i1352.id = i1353[0]
  i1352.name = i1353[1]
  return i1352
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings"] = function (request, data, root) {
  var i1354 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings' )
  var i1355 = data
  i1354.fixedDeltaTime = i1355[0]
  i1354.maximumDeltaTime = i1355[1]
  i1354.timeScale = i1355[2]
  i1354.maximumParticleTimestep = i1355[3]
  return i1354
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings"] = function (request, data, root) {
  var i1356 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings' )
  var i1357 = data
  i1356.gravity = new pc.Vec3( i1357[0], i1357[1], i1357[2] )
  i1356.defaultSolverIterations = i1357[3]
  i1356.bounceThreshold = i1357[4]
  i1356.autoSyncTransforms = !!i1357[5]
  i1356.autoSimulation = !!i1357[6]
  var i1359 = i1357[7]
  var i1358 = []
  for(var i = 0; i < i1359.length; i += 1) {
    i1358.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask', i1359[i + 0]) );
  }
  i1356.collisionMatrix = i1358
  return i1356
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask"] = function (request, data, root) {
  var i1362 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask' )
  var i1363 = data
  i1362.enabled = !!i1363[0]
  i1362.layerId = i1363[1]
  i1362.otherLayerId = i1363[2]
  return i1362
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings"] = function (request, data, root) {
  var i1364 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings' )
  var i1365 = data
  request.r(i1365[0], i1365[1], 0, i1364, 'material')
  i1364.gravity = new pc.Vec2( i1365[2], i1365[3] )
  i1364.positionIterations = i1365[4]
  i1364.velocityIterations = i1365[5]
  i1364.velocityThreshold = i1365[6]
  i1364.maxLinearCorrection = i1365[7]
  i1364.maxAngularCorrection = i1365[8]
  i1364.maxTranslationSpeed = i1365[9]
  i1364.maxRotationSpeed = i1365[10]
  i1364.baumgarteScale = i1365[11]
  i1364.baumgarteTOIScale = i1365[12]
  i1364.timeToSleep = i1365[13]
  i1364.linearSleepTolerance = i1365[14]
  i1364.angularSleepTolerance = i1365[15]
  i1364.defaultContactOffset = i1365[16]
  i1364.autoSimulation = !!i1365[17]
  i1364.queriesHitTriggers = !!i1365[18]
  i1364.queriesStartInColliders = !!i1365[19]
  i1364.callbacksOnDisable = !!i1365[20]
  i1364.reuseCollisionCallbacks = !!i1365[21]
  i1364.autoSyncTransforms = !!i1365[22]
  var i1367 = i1365[23]
  var i1366 = []
  for(var i = 0; i < i1367.length; i += 1) {
    i1366.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask', i1367[i + 0]) );
  }
  i1364.collisionMatrix = i1366
  return i1364
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask"] = function (request, data, root) {
  var i1370 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask' )
  var i1371 = data
  i1370.enabled = !!i1371[0]
  i1370.layerId = i1371[1]
  i1370.otherLayerId = i1371[2]
  return i1370
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.QualitySettings"] = function (request, data, root) {
  var i1372 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.QualitySettings' )
  var i1373 = data
  var i1375 = i1373[0]
  var i1374 = []
  for(var i = 0; i < i1375.length; i += 1) {
    i1374.push( request.d('Luna.Unity.DTO.UnityEngine.Assets.QualitySettings', i1375[i + 0]) );
  }
  i1372.qualityLevels = i1374
  var i1377 = i1373[1]
  var i1376 = []
  for(var i = 0; i < i1377.length; i += 1) {
    i1376.push( i1377[i + 0] );
  }
  i1372.names = i1376
  i1372.shadows = i1373[2]
  i1372.anisotropicFiltering = i1373[3]
  i1372.antiAliasing = i1373[4]
  i1372.lodBias = i1373[5]
  i1372.shadowCascades = i1373[6]
  i1372.shadowDistance = i1373[7]
  i1372.shadowmaskMode = i1373[8]
  i1372.shadowProjection = i1373[9]
  i1372.shadowResolution = i1373[10]
  i1372.softParticles = !!i1373[11]
  i1372.softVegetation = !!i1373[12]
  i1372.activeColorSpace = i1373[13]
  i1372.desiredColorSpace = i1373[14]
  i1372.masterTextureLimit = i1373[15]
  i1372.maxQueuedFrames = i1373[16]
  i1372.particleRaycastBudget = i1373[17]
  i1372.pixelLightCount = i1373[18]
  i1372.realtimeReflectionProbes = !!i1373[19]
  i1372.shadowCascade2Split = i1373[20]
  i1372.shadowCascade4Split = new pc.Vec3( i1373[21], i1373[22], i1373[23] )
  i1372.streamingMipmapsActive = !!i1373[24]
  i1372.vSyncCount = i1373[25]
  i1372.asyncUploadBufferSize = i1373[26]
  i1372.asyncUploadTimeSlice = i1373[27]
  i1372.billboardsFaceCameraPosition = !!i1373[28]
  i1372.shadowNearPlaneOffset = i1373[29]
  i1372.streamingMipmapsMemoryBudget = i1373[30]
  i1372.maximumLODLevel = i1373[31]
  i1372.streamingMipmapsAddAllCameras = !!i1373[32]
  i1372.streamingMipmapsMaxLevelReduction = i1373[33]
  i1372.streamingMipmapsRenderersPerFrame = i1373[34]
  i1372.resolutionScalingFixedDPIFactor = i1373[35]
  i1372.streamingMipmapsMaxFileIORequests = i1373[36]
  i1372.currentQualityLevel = i1373[37]
  return i1372
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar"] = function (request, data, root) {
  var i1380 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar' )
  var i1381 = data
  i1380.name = i1381[0]
  var i1383 = i1381[1]
  var i1382 = []
  for(var i = 0; i < i1383.length; i += 1) {
    i1382.push( request.d('Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair', i1383[i + 0]) );
  }
  i1380.tos = i1382
  var i1385 = i1381[2]
  var i1384 = []
  for(var i = 0; i < i1385.length; i += 1) {
    i1384.push( i1385[i + 0] );
  }
  i1380.constant = i1384
  i1380.isValid = !!i1381[3]
  i1380.isHuman = !!i1381[4]
  i1380.hasRootMotion = !!i1381[5]
  return i1380
}

Deserializers["Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair"] = function (request, data, root) {
  var i1388 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair' )
  var i1389 = data
  i1388.hash = i1389[0]
  i1388.path = i1389[1]
  return i1388
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame"] = function (request, data, root) {
  var i1392 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame' )
  var i1393 = data
  i1392.weight = i1393[0]
  i1392.vertices = i1393[1]
  i1392.normals = i1393[2]
  i1392.tangents = i1393[3]
  return i1392
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+RenderObjectsSettings"] = function (request, data, root) {
  var i1394 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+RenderObjectsSettings' )
  var i1395 = data
  i1394.Event = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i1395[0], i1394.Event)
  i1394.filterSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+FilterSettings', i1395[1], i1394.filterSettings)
  i1394.overrideMaterialId = i1395[2]
  i1394.overrideMaterialPassIndex = i1395[3]
  i1394.overrideShaderId = i1395[4]
  i1394.overrideShaderPassIndex = i1395[5]
  i1394.overrideMode = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i1395[6], i1394.overrideMode)
  i1394.overrideDepthState = !!i1395[7]
  i1394.depthCompareFunction = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i1395[8], i1394.depthCompareFunction)
  i1394.enableWrite = !!i1395[9]
  i1394.stencilSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.StencilStateData', i1395[10], i1394.stencilSettings)
  i1394.cameraSettings = request.d('Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+CustomCameraSettings', i1395[11], i1394.cameraSettings)
  return i1394
}

Deserializers["TMPro.GlyphValueRecord_Legacy"] = function (request, data, root) {
  var i1396 = root || request.c( 'TMPro.GlyphValueRecord_Legacy' )
  var i1397 = data
  i1396.xPlacement = i1397[0]
  i1396.yPlacement = i1397[1]
  i1396.xAdvance = i1397[2]
  i1396.yAdvance = i1397[3]
  return i1396
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.EnumDescription"] = function (request, data, root) {
  var i1398 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.EnumDescription' )
  var i1399 = data
  i1398.Value = i1399[0]
  return i1398
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+FilterSettings"] = function (request, data, root) {
  var i1400 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+FilterSettings' )
  var i1401 = data
  i1400.RenderQueueType = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i1401[0], i1400.RenderQueueType)
  i1400.LayerMask = i1401[1]
  var i1403 = i1401[2]
  var i1402 = []
  for(var i = 0; i < i1403.length; i += 1) {
    i1402.push( i1403[i + 0] );
  }
  i1400.PassNames = i1402
  return i1400
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.StencilStateData"] = function (request, data, root) {
  var i1404 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.StencilStateData' )
  var i1405 = data
  i1404.overrideStencilState = !!i1405[0]
  i1404.stencilReference = i1405[1]
  i1404.stencilCompareFunctionValue = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i1405[2], i1404.stencilCompareFunctionValue)
  i1404.passOperationValue = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i1405[3], i1404.passOperationValue)
  i1404.failOperationValue = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i1405[4], i1404.failOperationValue)
  i1404.zFailOperationValue = request.d('Luna.Unity.DTO.UnityEngine.Assets.EnumDescription', i1405[5], i1404.zFailOperationValue)
  return i1404
}

Deserializers["Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+CustomCameraSettings"] = function (request, data, root) {
  var i1406 = root || request.c( 'Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+CustomCameraSettings' )
  var i1407 = data
  i1406.overrideCamera = !!i1407[0]
  i1406.restoreCamera = !!i1407[1]
  i1406.offset = new pc.Vec4( i1407[2], i1407[3], i1407[4], i1407[5] )
  i1406.cameraFieldOfView = i1407[6]
  return i1406
}

Deserializers.fields = {"Luna.Unity.DTO.UnityEngine.Assets.Material":{"name":0,"shader":1,"renderQueue":3,"enableInstancing":4,"floatParameters":5,"colorParameters":6,"vectorParameters":7,"textureParameters":8,"materialFlags":9},"Luna.Unity.DTO.UnityEngine.Assets.Material+FloatParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+ColorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+VectorParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+TextureParameter":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Material+MaterialFlag":{"name":0,"enabled":1},"Luna.Unity.DTO.UnityEngine.Textures.Texture2D":{"name":0,"width":1,"height":2,"mipmapCount":3,"anisoLevel":4,"filterMode":5,"hdr":6,"format":7,"wrapMode":8,"alphaIsTransparency":9,"alphaSource":10,"graphicsFormat":11,"sRGBTexture":12,"desiredColorSpace":13,"wrapU":14,"wrapV":15},"Luna.Unity.DTO.UnityEngine.Assets.Mesh":{"name":0,"halfPrecision":1,"useSimplification":2,"useUInt32IndexFormat":3,"vertexCount":4,"aabb":5,"streams":6,"vertices":7,"subMeshes":8,"bindposes":9,"blendShapes":10},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+SubMesh":{"triangles":0},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShape":{"name":0,"frames":1},"Luna.Unity.DTO.UnityEngine.Components.Transform":{"position":0,"scale":3,"rotation":6},"Luna.Unity.DTO.UnityEngine.Components.SpriteRenderer":{"color":0,"sprite":4,"flipX":6,"flipY":7,"drawMode":8,"size":9,"tileMode":11,"adaptiveModeThreshold":12,"maskInteraction":13,"spriteSortPoint":14,"enabled":15,"sharedMaterial":16,"sharedMaterials":18,"receiveShadows":19,"shadowCastingMode":20,"sortingLayerID":21,"sortingOrder":22,"lightmapIndex":23,"lightmapSceneIndex":24,"lightmapScaleOffset":25,"lightProbeUsage":29,"reflectionProbeUsage":30},"Luna.Unity.DTO.UnityEngine.Scene.GameObject":{"name":0,"tagId":1,"enabled":2,"isStatic":3,"layer":4},"Luna.Unity.DTO.UnityEngine.Textures.Cubemap":{"name":0,"atlasId":1,"mipmapCount":2,"hdr":3,"size":4,"anisoLevel":5,"filterMode":6,"rects":7,"wrapU":8,"wrapV":9},"Luna.Unity.DTO.UnityEngine.Scene.Scene":{"name":0,"index":1,"startup":2},"Luna.Unity.DTO.UnityEngine.Components.Camera":{"aspect":0,"orthographic":1,"orthographicSize":2,"backgroundColor":3,"nearClipPlane":7,"farClipPlane":8,"fieldOfView":9,"depth":10,"clearFlags":11,"cullingMask":12,"rect":13,"targetTexture":14,"usePhysicalProperties":16,"focalLength":17,"sensorSize":18,"lensShift":20,"gateFit":22,"commandBufferCount":23,"cameraType":24,"enabled":25},"Luna.Unity.DTO.UnityEngine.Components.Light":{"type":0,"color":1,"cullingMask":5,"intensity":6,"range":7,"spotAngle":8,"shadows":9,"shadowNormalBias":10,"shadowBias":11,"shadowStrength":12,"shadowResolution":13,"lightmapBakeType":14,"renderMode":15,"cookie":16,"cookieSize":18,"shadowNearPlane":19,"occlusionMaskChannel":20,"isBaked":21,"mixedLightingMode":22,"enabled":23},"Luna.Unity.DTO.UnityEngine.Components.Animator":{"animatorController":0,"avatar":2,"updateMode":4,"hasTransformHierarchy":5,"applyRootMotion":6,"humanBones":7,"enabled":8},"Luna.Unity.DTO.UnityEngine.Components.BoxCollider":{"center":0,"size":3,"enabled":6,"isTrigger":7,"material":8},"Luna.Unity.DTO.UnityEngine.Components.AudioSource":{"clip":0,"outputAudioMixerGroup":2,"playOnAwake":4,"loop":5,"time":6,"volume":7,"pitch":8,"enabled":9},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer":{"sharedMesh":0,"bones":2,"updateWhenOffscreen":3,"localBounds":4,"rootBone":5,"blendShapesWeights":7,"enabled":8,"sharedMaterial":9,"sharedMaterials":11,"receiveShadows":12,"shadowCastingMode":13,"sortingLayerID":14,"sortingOrder":15,"lightmapIndex":16,"lightmapSceneIndex":17,"lightmapScaleOffset":18,"lightProbeUsage":22,"reflectionProbeUsage":23},"Luna.Unity.DTO.UnityEngine.Components.SkinnedMeshRenderer+BlendShapeWeight":{"weight":0},"Luna.Unity.DTO.UnityEngine.Components.RectTransform":{"pivot":0,"anchorMin":2,"anchorMax":4,"sizeDelta":6,"anchoredPosition3D":8,"rotation":11,"scale":15},"Luna.Unity.DTO.UnityEngine.Components.MeshRenderer":{"additionalVertexStreams":0,"enabled":2,"sharedMaterial":3,"sharedMaterials":5,"receiveShadows":6,"shadowCastingMode":7,"sortingLayerID":8,"sortingOrder":9,"lightmapIndex":10,"lightmapSceneIndex":11,"lightmapScaleOffset":12,"lightProbeUsage":16,"reflectionProbeUsage":17},"Luna.Unity.DTO.UnityEngine.Components.MeshFilter":{"sharedMesh":0},"Luna.Unity.DTO.UnityEngine.Components.Rigidbody":{"mass":0,"drag":1,"angularDrag":2,"useGravity":3,"isKinematic":4,"constraints":5,"maxAngularVelocity":6,"collisionDetectionMode":7,"interpolation":8},"Luna.Unity.DTO.UnityEngine.Components.Canvas":{"planeDistance":0,"referencePixelsPerUnit":1,"isFallbackOverlay":2,"renderMode":3,"renderOrder":4,"sortingLayerName":5,"sortingOrder":6,"scaleFactor":7,"worldCamera":8,"overrideSorting":10,"pixelPerfect":11,"targetDisplay":12,"overridePixelPerfect":13,"enabled":14},"Luna.Unity.DTO.UnityEngine.Components.CanvasRenderer":{"cullTransparentMesh":0},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings":{"ambientIntensity":0,"reflectionIntensity":1,"ambientMode":2,"ambientLight":3,"ambientSkyColor":7,"ambientGroundColor":11,"ambientEquatorColor":15,"fogColor":19,"fogEndDistance":23,"fogStartDistance":24,"fogDensity":25,"fog":26,"skybox":27,"fogMode":29,"lightmaps":30,"lightProbes":31,"lightmapsMode":32,"mixedBakeMode":33,"environmentLightingMode":34,"ambientProbe":35,"customReflection":36,"defaultReflection":38,"defaultReflectionMode":40,"defaultReflectionResolution":41,"sunLightObjectId":42,"pixelLightCount":43,"defaultReflectionHDR":44,"hasLightDataAsset":45,"hasManualGenerate":46},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+Lightmap":{"lightmapColor":0,"lightmapDirection":2,"shadowMask":4},"Luna.Unity.DTO.UnityEngine.Assets.RenderSettings+LightProbes":{"bakedProbes":0,"positions":1,"hullRays":2,"tetrahedra":3,"neighbours":4,"matrices":5},"Luna.Unity.DTO.UnityEngine.Assets.UniversalRenderPipelineAsset":{"AdditionalLightsRenderingMode":0,"LightRenderingMode":1,"MainLightRenderingModeValue":2,"SupportsMainLightShadows":3,"MixedLightingSupported":4,"MainLightShadowmapResolutionValue":5,"SupportsSoftShadows":6,"SoftShadowQualityValue":7,"ShadowDistance":8,"ShadowCascadeCount":9,"Cascade2Split":10,"Cascade3Split":11,"Cascade4Split":13,"CascadeBorder":16,"ShadowDepthBias":17,"ShadowNormalBias":18,"RequireDepthTexture":19,"RequireOpaqueTexture":20,"scriptableRendererData":21},"Luna.Unity.DTO.UnityEngine.Assets.LightRenderingMode":{"Disabled":0,"PerVertex":1,"PerPixel":2},"Luna.Unity.DTO.UnityEngine.Assets.ScriptableRendererData":{"opaqueLayerMask":0,"transparentLayerMask":1,"RenderObjectsFeatures":2,"name":3},"Luna.Unity.DTO.UnityEngine.Assets.RenderObjects":{"settings":0,"name":1,"typeName":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader":{"ShaderCompilationErrors":0,"name":1,"guid":2,"shaderDefinedKeywords":3,"passes":4,"usePasses":5,"defaultParameterValues":6,"unityFallbackShader":7,"readDepth":9,"hasDepthOnlyPass":10,"isCreatedByShaderGraph":11,"disableBatching":12,"compiled":13},"Luna.Unity.DTO.UnityEngine.Assets.Shader+ShaderCompilationError":{"shaderName":0,"errorMessage":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass":{"id":0,"subShaderIndex":1,"name":2,"passType":3,"grabPassTextureName":4,"usePass":5,"zTest":6,"zWrite":7,"culling":8,"blending":9,"alphaBlending":10,"colorWriteMask":11,"offsetUnits":12,"offsetFactor":13,"stencilRef":14,"stencilReadMask":15,"stencilWriteMask":16,"stencilOp":17,"stencilOpFront":18,"stencilOpBack":19,"tags":20,"passDefinedKeywords":21,"passDefinedKeywordGroups":22,"variants":23,"excludedVariants":24,"hasDepthReader":25},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Value":{"val":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Blending":{"src":0,"dst":1,"op":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+StencilOp":{"pass":0,"fail":1,"zFail":2,"comp":3},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Tag":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+KeywordGroup":{"keywords":0,"hasDiscard":1},"Luna.Unity.DTO.UnityEngine.Assets.Shader+Pass+Variant":{"passId":0,"subShaderIndex":1,"keywords":2,"vertexProgram":3,"fragmentProgram":4,"exportedForWebGl2":5,"readDepth":6},"Luna.Unity.DTO.UnityEngine.Assets.Shader+UsePass":{"shader":0,"pass":2},"Luna.Unity.DTO.UnityEngine.Assets.Shader+DefaultParameterValue":{"name":0,"type":1,"value":2,"textureValue":6,"shaderPropertyFlag":7},"Luna.Unity.DTO.UnityEngine.Textures.Sprite":{"name":0,"texture":1,"aabb":3,"vertices":4,"triangles":5,"textureRect":6,"packedRect":10,"border":14,"transparency":18,"bounds":19,"pixelsPerUnit":20,"textureWidth":21,"textureHeight":22,"nativeSize":23,"pivot":25,"textureRectOffset":27},"Luna.Unity.DTO.UnityEngine.Assets.AudioClip":{"name":0},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip":{"name":0,"wrapMode":1,"isLooping":2,"length":3,"curves":4,"events":5,"halfPrecision":6,"_frameRate":7,"localBounds":8,"hasMuscleCurves":9,"clipMuscleConstant":10,"clipBindingConstant":11},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve":{"path":0,"hash":1,"componentType":2,"property":3,"keys":4,"objectReferenceKeys":5},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationCurve+ObjectReferenceKey":{"time":0,"value":1},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationEvent":{"functionName":0,"floatParameter":1,"intParameter":2,"stringParameter":3,"objectReferenceParameter":4,"time":6},"Luna.Unity.DTO.UnityEngine.Animation.Data.Bounds":{"center":0,"extends":3},"Luna.Unity.DTO.UnityEngine.Animation.Data.AnimationClip+AnimationClipBindingConstant":{"genericBindings":0,"pptrCurveMapping":1},"Luna.Unity.DTO.UnityEngine.Assets.Font":{"name":0,"ascent":1,"originalLineHeight":2,"fontSize":3,"characterInfo":4,"texture":5,"originalFontSize":7},"Luna.Unity.DTO.UnityEngine.Assets.Font+CharacterInfo":{"index":0,"advance":1,"bearing":2,"glyphWidth":3,"glyphHeight":4,"minX":5,"maxX":6,"minY":7,"maxY":8,"uvBottomLeftX":9,"uvBottomLeftY":10,"uvBottomRightX":11,"uvBottomRightY":12,"uvTopLeftX":13,"uvTopLeftY":14,"uvTopRightX":15,"uvTopRightY":16},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorController":{"name":0,"layers":1,"parameters":2,"animationClips":3,"avatarUnsupported":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerLayer":{"name":0,"defaultWeight":1,"blendingMode":2,"avatarMask":3,"syncedLayerIndex":4,"syncedLayerAffectsTiming":5,"syncedLayers":6,"stateMachine":7},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateMachine":{"id":0,"name":1,"path":2,"states":3,"machines":4,"entryStateTransitions":5,"exitStateTransitions":6,"anyStateTransitions":7,"defaultStateId":8},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorState":{"id":0,"name":1,"cycleOffset":2,"cycleOffsetParameter":3,"cycleOffsetParameterActive":4,"mirror":5,"mirrorParameter":6,"mirrorParameterActive":7,"motionId":8,"nameHash":9,"fullPathHash":10,"speed":11,"speedParameter":12,"speedParameterActive":13,"tag":14,"tagHash":15,"writeDefaultValues":16,"behaviours":17,"transitions":18},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorStateTransition":{"fullPath":0,"canTransitionToSelf":1,"duration":2,"exitTime":3,"hasExitTime":4,"hasFixedDuration":5,"interruptionSource":6,"offset":7,"orderedInterruption":8,"destinationStateId":9,"isExit":10,"mute":11,"solo":12,"conditions":13},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorCondition":{"mode":0,"parameter":1,"threshold":2},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorTransition":{"destinationStateId":0,"isExit":1,"mute":2,"solo":3,"conditions":4},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.AnimatorControllerParameter":{"defaultBool":0,"defaultFloat":1,"defaultInt":2,"name":3,"nameHash":4,"type":5},"Luna.Unity.DTO.UnityEngine.Assets.TextAsset":{"name":0,"bytes64":1,"data":2},"Luna.Unity.DTO.UnityEngine.Assets.Resources":{"files":0,"componentToPrefabIds":1},"Luna.Unity.DTO.UnityEngine.Assets.Resources+File":{"path":0,"unityObject":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings":{"scriptsExecutionOrder":0,"sortingLayers":1,"cullingLayers":2,"timeSettings":3,"physicsSettings":4,"physics2DSettings":5,"qualitySettings":6,"enableRealtimeShadows":7,"enableAutoInstancing":8,"enableStaticBatching":9,"enableDynamicBatching":10,"usePreservativeDynamicBatching":11,"lightmapEncodingQuality":12,"desiredColorSpace":13,"allTags":14},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+ScriptsExecutionOrder":{"name":0,"value":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+SortingLayer":{"id":0,"name":1,"value":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+CullingLayer":{"id":0,"name":1},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+TimeSettings":{"fixedDeltaTime":0,"maximumDeltaTime":1,"timeScale":2,"maximumParticleTimestep":3},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings":{"gravity":0,"defaultSolverIterations":3,"bounceThreshold":4,"autoSyncTransforms":5,"autoSimulation":6,"collisionMatrix":7},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+PhysicsSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings":{"material":0,"gravity":2,"positionIterations":4,"velocityIterations":5,"velocityThreshold":6,"maxLinearCorrection":7,"maxAngularCorrection":8,"maxTranslationSpeed":9,"maxRotationSpeed":10,"baumgarteScale":11,"baumgarteTOIScale":12,"timeToSleep":13,"linearSleepTolerance":14,"angularSleepTolerance":15,"defaultContactOffset":16,"autoSimulation":17,"queriesHitTriggers":18,"queriesStartInColliders":19,"callbacksOnDisable":20,"reuseCollisionCallbacks":21,"autoSyncTransforms":22,"collisionMatrix":23},"Luna.Unity.DTO.UnityEngine.Assets.ProjectSettings+Physics2DSettings+CollisionMask":{"enabled":0,"layerId":1,"otherLayerId":2},"Luna.Unity.DTO.UnityEngine.Assets.QualitySettings":{"qualityLevels":0,"names":1,"shadows":2,"anisotropicFiltering":3,"antiAliasing":4,"lodBias":5,"shadowCascades":6,"shadowDistance":7,"shadowmaskMode":8,"shadowProjection":9,"shadowResolution":10,"softParticles":11,"softVegetation":12,"activeColorSpace":13,"desiredColorSpace":14,"masterTextureLimit":15,"maxQueuedFrames":16,"particleRaycastBudget":17,"pixelLightCount":18,"realtimeReflectionProbes":19,"shadowCascade2Split":20,"shadowCascade4Split":21,"streamingMipmapsActive":24,"vSyncCount":25,"asyncUploadBufferSize":26,"asyncUploadTimeSlice":27,"billboardsFaceCameraPosition":28,"shadowNearPlaneOffset":29,"streamingMipmapsMemoryBudget":30,"maximumLODLevel":31,"streamingMipmapsAddAllCameras":32,"streamingMipmapsMaxLevelReduction":33,"streamingMipmapsRenderersPerFrame":34,"resolutionScalingFixedDPIFactor":35,"streamingMipmapsMaxFileIORequests":36,"currentQualityLevel":37},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar":{"name":0,"tos":1,"constant":2,"isValid":3,"isHuman":4,"hasRootMotion":5},"Luna.Unity.DTO.UnityEngine.Animation.Mecanim.Avatar+TOSPair":{"hash":0,"path":1},"Luna.Unity.DTO.UnityEngine.Assets.Mesh+BlendShapeFrame":{"weight":0,"vertices":1,"normals":2,"tangents":3},"Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+RenderObjectsSettings":{"Event":0,"filterSettings":1,"overrideMaterialId":2,"overrideMaterialPassIndex":3,"overrideShaderId":4,"overrideShaderPassIndex":5,"overrideMode":6,"overrideDepthState":7,"depthCompareFunction":8,"enableWrite":9,"stencilSettings":10,"cameraSettings":11},"Luna.Unity.DTO.UnityEngine.Assets.EnumDescription":{"Value":0},"Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+FilterSettings":{"RenderQueueType":0,"LayerMask":1,"PassNames":2},"Luna.Unity.DTO.UnityEngine.Assets.StencilStateData":{"overrideStencilState":0,"stencilReference":1,"stencilCompareFunctionValue":2,"passOperationValue":3,"failOperationValue":4,"zFailOperationValue":5},"Luna.Unity.DTO.UnityEngine.Assets.RenderObjects+CustomCameraSettings":{"overrideCamera":0,"restoreCamera":1,"offset":2,"cameraFieldOfView":6}}

Deserializers.requiredComponents = {"61":[62],"63":[62],"64":[62],"65":[62],"66":[62],"67":[62],"68":[23],"69":[6],"70":[35],"71":[35],"72":[35],"73":[35],"74":[35],"75":[35],"76":[35],"77":[78],"79":[78],"80":[78],"81":[78],"82":[78],"83":[78],"84":[78],"85":[78],"86":[78],"87":[78],"88":[78],"89":[78],"90":[78],"91":[6],"92":[26],"93":[94],"95":[94],"39":[25],"96":[25],"97":[6],"9":[6],"11":[10],"98":[25],"99":[25],"41":[39],"44":[43,25],"100":[25],"40":[39],"101":[25],"102":[25],"103":[25],"104":[25],"105":[25],"106":[25],"107":[25],"108":[25],"109":[25],"110":[43,25],"111":[25],"112":[25],"113":[25],"114":[25],"115":[43,25],"116":[25],"117":[46],"118":[46],"119":[46],"120":[46],"121":[6],"122":[6],"47":[46],"123":[39],"124":[25],"20":[26,25],"45":[25,43],"125":[25],"126":[43,25],"127":[26],"128":[43,25],"129":[25]}

Deserializers.types = ["UnityEngine.Shader","UnityEngine.Texture2D","UnityEngine.Transform","UnityEngine.SpriteRenderer","UnityEngine.Sprite","UnityEngine.Material","UnityEngine.Camera","UnityEngine.AudioListener","UnityEngine.MonoBehaviour","UnityEngine.Rendering.Universal.UniversalAdditionalCameraData","UnityEngine.Light","UnityEngine.Rendering.Universal.UniversalAdditionalLightData","UnityEngine.Rendering.Volume","UnityEngine.Rendering.VolumeProfile","UnityEngine.Animator","UnityEditor.Animations.AnimatorController","UnityEngine.Avatar","InterestObj","UnityEngine.BoxCollider","Chest","TMPro.TextMeshPro","UnityEngine.AudioSource","UnityEngine.AudioClip","UnityEngine.SkinnedMeshRenderer","UnityEngine.Mesh","UnityEngine.RectTransform","UnityEngine.MeshRenderer","UnityEngine.EventSystems.UIBehaviour","TMPro.TMP_FontAsset","UnityEngine.MeshFilter","FishAnimations","BezierPathDrawer","UnityEngine.GameObject","Player","MainUI","UnityEngine.Rigidbody","Enemy","WayPoinChanger","BootStrap","UnityEngine.Canvas","UnityEngine.UI.CanvasScaler","UnityEngine.UI.GraphicRaycaster","UnityEngine.UI.Button","UnityEngine.CanvasRenderer","UnityEngine.UI.Image","TMPro.TextMeshProUGUI","UnityEngine.EventSystems.EventSystem","UnityEngine.InputSystem.UI.InputSystemUIInputModule","UnityEngine.InputSystem.InputActionAsset","UnityEngine.InputSystem.InputActionReference","UnityEngine.Cubemap","UnityEngine.Rendering.Universal.Tonemapping","UnityEngine.Rendering.Universal.Bloom","UnityEngine.Rendering.Universal.MotionBlur","UnityEngine.Rendering.Universal.Vignette","UnityEngine.Font","DG.Tweening.Core.DOTweenSettings","TMPro.TMP_Settings","TMPro.TMP_SpriteAsset","TMPro.TMP_StyleSheet","UnityEngine.TextAsset","UnityEngine.AudioLowPassFilter","UnityEngine.AudioBehaviour","UnityEngine.AudioHighPassFilter","UnityEngine.AudioReverbFilter","UnityEngine.AudioDistortionFilter","UnityEngine.AudioEchoFilter","UnityEngine.AudioChorusFilter","UnityEngine.Cloth","UnityEngine.FlareLayer","UnityEngine.ConstantForce","UnityEngine.Joint","UnityEngine.HingeJoint","UnityEngine.SpringJoint","UnityEngine.FixedJoint","UnityEngine.CharacterJoint","UnityEngine.ConfigurableJoint","UnityEngine.CompositeCollider2D","UnityEngine.Rigidbody2D","UnityEngine.Joint2D","UnityEngine.AnchoredJoint2D","UnityEngine.SpringJoint2D","UnityEngine.DistanceJoint2D","UnityEngine.FrictionJoint2D","UnityEngine.HingeJoint2D","UnityEngine.RelativeJoint2D","UnityEngine.SliderJoint2D","UnityEngine.TargetJoint2D","UnityEngine.FixedJoint2D","UnityEngine.WheelJoint2D","UnityEngine.ConstantForce2D","UnityEngine.StreamingController","UnityEngine.TextMesh","UnityEngine.Tilemaps.TilemapRenderer","UnityEngine.Tilemaps.Tilemap","UnityEngine.Tilemaps.TilemapCollider2D","UnityEngine.Rendering.UI.UIFoldout","UnityEngine.Experimental.Rendering.Universal.PixelPerfectCamera","UnityEngine.UI.Dropdown","UnityEngine.UI.Graphic","UnityEngine.UI.AspectRatioFitter","UnityEngine.UI.ContentSizeFitter","UnityEngine.UI.GridLayoutGroup","UnityEngine.UI.HorizontalLayoutGroup","UnityEngine.UI.HorizontalOrVerticalLayoutGroup","UnityEngine.UI.LayoutElement","UnityEngine.UI.LayoutGroup","UnityEngine.UI.VerticalLayoutGroup","UnityEngine.UI.Mask","UnityEngine.UI.MaskableGraphic","UnityEngine.UI.RawImage","UnityEngine.UI.RectMask2D","UnityEngine.UI.Scrollbar","UnityEngine.UI.ScrollRect","UnityEngine.UI.Slider","UnityEngine.UI.Text","UnityEngine.UI.Toggle","UnityEngine.EventSystems.BaseInputModule","UnityEngine.EventSystems.PointerInputModule","UnityEngine.EventSystems.StandaloneInputModule","UnityEngine.EventSystems.TouchInputModule","UnityEngine.EventSystems.Physics2DRaycaster","UnityEngine.EventSystems.PhysicsRaycaster","UnityEngine.InputSystem.UI.TrackedDeviceRaycaster","TMPro.TextContainer","TMPro.TMP_Dropdown","TMPro.TMP_SelectionCaret","TMPro.TMP_SubMesh","TMPro.TMP_SubMeshUI","TMPro.TMP_Text"]

Deserializers.unityVersion = "2022.3.22f1";

Deserializers.productName = "PlayableADS";

Deserializers.lunaInitializationTime = "07/06/2026 10:26:43";

Deserializers.lunaDaysRunning = "0.1";

Deserializers.lunaVersion = "7.2.0";

Deserializers.lunaSHA = "ea08d29afe2968efcb8d91d5624f033c6485cc68";

Deserializers.creativeName = "";

Deserializers.lunaAppID = "31439";

Deserializers.projectId = "a5bf603ff57ffb742b4205beb72682d9";

Deserializers.packagesInfo = "com.unity.inputsystem: 1.19.0\ncom.unity.render-pipelines.universal: 17.3.0\ncom.unity.textmeshpro: 3.0.9\ncom.unity.timeline: 1.8.12\ncom.unity.ugui: 2.0.0";

Deserializers.externalJsLibraries = "";

Deserializers.androidLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.androidLink?window.$environment.packageConfig.androidLink:'Empty';

Deserializers.iosLink = ( typeof window !== "undefined")&&window.$environment.packageConfig.iosLink?window.$environment.packageConfig.iosLink:'Empty';

Deserializers.base64Enabled = "False";

Deserializers.minifyEnabled = "True";

Deserializers.isForceUncompressed = "False";

Deserializers.isAntiAliasingEnabled = "False";

Deserializers.isRuntimeAnalysisEnabledForCode = "False";

Deserializers.runtimeAnalysisExcludedClassesCount = "0";

Deserializers.runtimeAnalysisExcludedMethodsCount = "0";

Deserializers.runtimeAnalysisExcludedModules = "";

Deserializers.isRuntimeAnalysisEnabledForShaders = "True";

Deserializers.isRealtimeShadowsEnabled = "False";

Deserializers.isLunaCompilerV2Used = "False";

Deserializers.companyName = "DefaultCompany";

Deserializers.buildPlatform = "StandaloneWindows64";

Deserializers.applicationIdentifier = "com.Unity-Technologies.com.unity.template.urp-blank";

Deserializers.disableAntiAliasing = true;

Deserializers.graphicsConstraint = 24;

Deserializers.linearColorSpace = true;

Deserializers.buildID = "614322e0-119c-4dec-922d-11d184744179";

Deserializers.runtimeInitializeOnLoadInfos = [[["UnityEngine","Rendering","DebugUpdater","RuntimeInit"],["UnityEngine","Experimental","Rendering","ScriptableRuntimeReflectionSystemSettings","ScriptingDirtyReflectionSystemInstance"]],[["Sirenix","Utilities","UnityVersion","EnsureLoaded"],["Sirenix","Serialization","Utilities","UnityVersion","EnsureLoaded"],["Sirenix","Serialization","UnitySerializationInitializer","InitializeRuntime"],["UnityEngine","InputSystem","InputSystem","RunInitialUpdate"]],[],[["UnityEngine","Experimental","Rendering","XRSystem","XRSystemInit"]],[["UnityEngine","InputSystem","InputSystem","RunInitializeInPlayer"],["UnityEngine","InputSystem","UI","InputSystemUIInputModule","ResetDefaultActions"],["UnityEngine","Timeline","AnimatorBindingCache","ResetStaticsOnLoad"],["UnityEngine","Timeline","TrackAsset","ResetStaticsOnLoad"],["UnityEngine","Timeline","AnimationPreviewUtilities","ResetStaticsOnLoad"]]];

Deserializers.typeNameToIdMap = function(){ var i = 0; return Deserializers.types.reduce( function( res, item ) { res[ item ] = i++; return res; }, {} ) }()

