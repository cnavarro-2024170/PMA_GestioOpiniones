using System.IO;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc.ModelBinding;
using Microsoft.AspNetCore.Mvc.ModelBinding.Binders;

namespace AuthService.Api.ModelBinders;

public class FileDataModelBinderProvider : IModelBinderProvider
{
    public IModelBinder? GetBinder(ModelBinderProviderContext context)
    {
        if (context == null) return null;

        if (context.Metadata.ModelType == typeof(AuthService.Application.Interfaces.IFileData))
        {
            return new BinderTypeModelBinder(typeof(FileDataModelBinder));
        }

        return null;
    }
}

public class FileDataModelBinder : IModelBinder
{
    public async Task BindModelAsync(ModelBindingContext bindingContext)
    {
        if (bindingContext == null) return;

        var httpContext = bindingContext.HttpContext;
        if (!httpContext.Request.HasFormContentType)
        {
            bindingContext.Result = ModelBindingResult.Failed();
            return;
        }

        var form = await httpContext.Request.ReadFormAsync();
        var file = form.Files.FirstOrDefault();
        if (file == null)
        {
            bindingContext.Result = ModelBindingResult.Success(null);
            return;
        }

        using var ms = new MemoryStream();
        await file.CopyToAsync(ms);
        var bytes = ms.ToArray();

        var fileData = new ApiFileData(bytes, file.ContentType ?? string.Empty, file.FileName ?? string.Empty, file.Length);
        bindingContext.Result = ModelBindingResult.Success(fileData);
    }

    private sealed class ApiFileData : AuthService.Application.Interfaces.IFileData
    {
        public byte[] Data { get; }
        public string ContentType { get; }
        public string FileName { get; }
        public long Size { get; }

        public ApiFileData(byte[] data, string contentType, string fileName, long size)
        {
            Data = data;
            ContentType = contentType;
            FileName = fileName;
            Size = size;
        }
    }
}
